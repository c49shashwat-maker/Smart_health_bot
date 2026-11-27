import socket
import qrcode

def get_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

ip = get_ip()
url = f"http://{ip}:5173"

print("=" * 60)
print("  SMART HEALTH BOT - MOBILE ACCESS QR CODE")
print("=" * 60)
print(f"\n  Scan this QR code with your mobile camera to open:")
print(f"  URL: {url}\n")
print("  (Make sure your phone is connected to the same Wi-Fi)\n")

qr = qrcode.QRCode(box_size=1, border=2)
qr.add_data(url)
qr.make(fit=True)
qr.print_ascii(invert=True)

print("\n" + "=" * 60)
print(f"  Local computer URL : http://localhost:5173")
print(f"  Mobile Wi-Fi URL   : {url}")
print("=" * 60)
