import uvicorn
import os
import sys

if __name__ == "__main__":
    # Ensure we can import from the app directory
    sys.path.append(os.path.dirname(os.path.abspath(__file__)))
    
    # Run the application
    # reload=True enables auto-reload on code changes
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
