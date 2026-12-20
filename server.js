const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');
const geoip = require('geoip-lite');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// 中国34个省级行政区（23个省、5个自治区、4个直辖市、2个特别行政区）
const CHINA_PROVINCES = [
  '北京', '天津', '上海', '重庆',
  '河北', '山西', '辽宁', '吉林', '黑龙江',
  '江苏', '浙江', '安徽', '福建', '江西', '山东',
  '河南', '湖北', '湖南', '广东', '海南',
  '四川', '贵州', '云南', '陕西', '甘肃', '青海', '台湾',
  '内蒙古', '广西', '西藏', '宁夏', '新疆',
  '香港', '澳门'
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const SECURITY_HEADERS = {
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, noimageindex'
};

const REGION_MAP = {
  BJ: '北京', TJ: '天津', HE: '河北', SX: '山西', NM: '内蒙古',
  LN: '辽宁', JL: '吉林', HL: '黑龙江', SH: '上海', JS: '江苏',
  ZJ: '浙江', AH: '安徽', FJ: '福建', JX: '江西', SD: '山东',
  HA: '河南', HB: '湖北', HN: '湖南', GD: '广东', GX: '广西',
  HI: '海南', CQ: '重庆', SC: '四川', GZ: '贵州', YN: '云南',
  XZ: '西藏', SN: '陕西', GS: '甘肃', QH: '青海', NX: '宁夏',
  XJ: '新疆', TW: '台湾', HK: '香港', MO: '澳门'
};

function randomProvince() {
  return CHINA_PROVINCES[Math.floor(Math.random() * CHINA_PROVINCES.length)];
}

function resolveProvince(req) {
  const forwarded = req.headers['x-forwarded-for'];
  let ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '') || req.socket.remoteAddress || '';
  if (ip.startsWith('::ffff:')) ip = ip.slice(7);

  const geo = geoip.lookup(ip);
  if (geo) {
    if (geo.country === 'HK') return '香港';
    if (geo.country === 'MO') return '澳门';
    if (geo.country === 'TW') return '台湾';
    if (geo.country === 'CN' && REGION_MAP[geo.region]) {
      return REGION_MAP[geo.region];
    }
  }
  return randomProvince();
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && urlPath === '/api/online') {
    const count = wss.clients.size;
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify({ online: count }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/feedback') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 4096) req.destroy();
    });
    req.on('end', () => {
      // 仅接收匿名反馈，不记录IP、UA或任何可识别信息
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': 'application/json; charset=utf-8'
      });
      res.end(JSON.stringify({ ok: true }));
    });
    return;
  }

  // 静态文件服务
  let filePath = path.join(PUBLIC_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, SECURITY_HEADERS);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, SECURITY_HEADERS);
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
    });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server, path: '/ws' });

let waitingClient = null;

function sendJson(ws, payload) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(payload));
  }
}

function unpair(ws, notifyPartner = true) {
  if (waitingClient === ws) {
    waitingClient = null;
  }
  const partner = ws.partner;
  if (partner) {
    ws.partner = null;
    partner.partner = null;
    if (notifyPartner) {
      sendJson(partner, { type: 'partner_left' });
    }
  }
}

function enqueue(ws) {
  unpair(ws, true);
  if (waitingClient && waitingClient !== ws && waitingClient.readyState === 1) {
    const partner = waitingClient;
    waitingClient = null;
    ws.partner = partner;
    partner.partner = ws;

    sendJson(ws, { type: 'matched', province: partner.province, selfProvince: ws.province });
    sendJson(partner, { type: 'matched', province: ws.province, selfProvince: partner.province });
  } else {
    waitingClient = ws;
    sendJson(ws, { type: 'waiting' });
  }
}

wss.on('connection', (ws, req) => {
  ws.province = resolveProvince(req);
  ws.partner = null;

  ws.on('message', (raw) => {
    let data;
    try {
      data = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (data.type === 'find') {
      enqueue(ws);
    } else if (data.type === 'next') {
      enqueue(ws);
    } else if (data.type === 'msg' && ws.partner) {
      if (typeof data.emoji !== 'string' || !data.emoji) return;
      sendJson(ws.partner, {
        type: 'msg',
        id: data.id,
        emoji: data.emoji,
        big: Boolean(data.big)
      });
    } else if (data.type === 'react' && ws.partner) {
      if (typeof data.emoji !== 'string' || !data.targetId) return;
      sendJson(ws.partner, {
        type: 'react',
        targetId: data.targetId,
        emoji: data.emoji
      });
    }
  });

  ws.on('close', () => {
    unpair(ws, true);
  });

  ws.on('error', () => {
    unpair(ws, true);
  });
});

server.listen(PORT, () => {
  console.log(`emoji2emoji-cn server running at http://localhost:${PORT}`);
});
