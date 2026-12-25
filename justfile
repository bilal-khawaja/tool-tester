set windows-shell := ["powershell.exe", "-NoLogo", "-NoProfile", "-Command"]

python := if os_family() == "windows" { ".venv\\Scripts\\python.exe" } else { ".venv/bin/python" }
system_python := if os_family() == "windows" { "python" } else { "python3" }

# List commands
default:
    @just --list

# Install everything (run once)
setup: setup-backend setup-frontend

[working-directory: 'sample_server']
setup-backend:
    {{system_python}} -m venv .venv
    {{python}} -m pip install -r requirements.txt

[working-directory: 'web']
setup-frontend:
    npm install

# Start the sample MCP servers on port 8000
[working-directory: 'sample_server']
backend:
    {{python}} server.py

# Start the web page on port 5173
[working-directory: 'web']
frontend:
    npm run dev

# Start both (Ctrl+C stops both)
[parallel]
dev: backend frontend

# Run unit tests
[working-directory: 'web']
test:
    npm test
