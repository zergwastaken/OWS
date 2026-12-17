import http.server
import socketserver
import os

# 1. Set your target folder and port
FOLDER_PATH = r"C:\Users\DMGrinager\OneDrive - United States Coast Guard\Desktop\onwatchshenanigans"  # Use 'r' for Windows paths
PORT = 8000

# 2. Change the current working directory to the target folder
os.chdir(FOLDER_PATH)

# 3. Start the server
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving folder: {FOLDER_PATH}")
    print(f"Server started at http://localhost:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
        httpd.server_close()
