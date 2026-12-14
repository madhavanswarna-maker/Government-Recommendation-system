import os
import pymysql
from dotenv import load_dotenv
from urllib.parse import urlparse

load_dotenv()

database_url = os.environ.get('DATABASE_URL')

if not database_url or 'mysql' not in database_url:
    print("Not using MySQL or DATABASE_URL not found.")
    exit(0)

# Parse the URL
# Format: mysql+pymysql://user:password@host/dbname
try:
    # Remove mysql+pymysql://
    url_str = database_url.replace('mysql+pymysql://', 'mysql://')
    result = urlparse(url_str)
    
    username = result.username
    password = result.password
    host = result.hostname
    port = result.port or 3306
    db_name = result.path.lstrip('/')
    
    print(f"Connecting to MySQL at {host} as {username}...")
    
    conn = pymysql.connect(
        host=host,
        user=username,
        password=password,
        port=port
    )
    
    cursor = conn.cursor()
    print(f"Creating database '{db_name}' if it doesn't exist...")
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
    conn.commit()
    conn.close()
    print("Database created successfully!")

except Exception as e:
    print(f"Error creating database: {e}")
