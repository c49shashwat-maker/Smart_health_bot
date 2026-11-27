import socket
import qrcode
import qrcode.image.svg

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
try:
    s.connect(('10.255.255.255', 1))
    ip = s.getsockname()[0]
except Exception:
    ip = '127.0.0.1'
finally:
    s.close()

url = f"http://{ip}:5173"
factory = qrcode.image.svg.SvgPathImage
img = qrcode.make(url, image_factory=factory)
svg_str = img.to_string(encoding='unicode')

html_content = """<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Smart Health Bot - Mobile Scan</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; text-align: center; background: #f0fdfa; padding: 40px 20px; color: #134e4a; }
        .card { background: white; max-width: 420px; margin: 0 auto; padding: 30px; border-radius: 24px; box-shadow: 0 10px 30px rgba(13,148,136,0.12); border: 1px solid #ccfbf1; }
        .icon { font-size: 40px; margin-bottom: 10px; }
        h1 { color: #0f766e; font-size: 24px; margin: 0 0 8px 0; }
        p { color: #4b5563; font-size: 14px; margin: 0 0 20px 0; }
        .qr-box { margin: 20px auto; padding: 16px; background: #f8fafc; border-radius: 16px; border: 1px dashed #99f6e4; display: inline-block; }
        .qr-box svg { width: 240px; height: 240px; display: block; }
        .url-box { margin-top: 15px; }
        .url { display: inline-block; background: #ccfbf1; padding: 8px 16px; border-radius: 8px; font-weight: 600; color: #0f766e; font-size: 16px; text-decoration: none; }
        .tip { font-size: 13px; color: #6b7280; margin-top: 20px; line-height: 1.4; }
    </style>
</head>
<body>
    <div class="card">
        <div class="icon">🩺 📱</div>
        <h1>Scan with Phone Camera</h1>
        <p>Open Smart Health Bot directly on your phone</p>
        <div class="qr-box">
            """ + svg_str + """
        </div>
        <div class="url-box">
            <a class="url" href='""" + url + """' target='_blank'>""" + url + """</a>
        </div>
        <div class="tip">
            ✨ Make sure your phone is connected to the same Wi-Fi network as this PC.
        </div>
    </div>
</body>
</html>"""

with open(r'C:\Users\Admin\Desktop\health_bot\mobile_qr.html', 'w', encoding='utf-8') as f:
    f.write(html_content)

print(f"Generated QR page for URL: {url}")
