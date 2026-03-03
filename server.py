import http.server
import socketserver
import os

# Define the port to run the server on
PORT = 8080

# Set the directory to server files from (current directory)
web_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(web_dir)

# Handler to serve the files
Handler = http.server.SimpleHTTPRequestHandler

# Create the server object
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at http://localhost:{PORT}")
    print("Press Ctrl+C to stop the server.")
    try:
        # Start the server
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        httpd.shutdown()
