"""
SHEESHAM FURNS - Admin Login Test
Manual .env reader (guaranteed to work)
"""
from pathlib import Path
from supabase import create_client


# ============================================================
# Manual .env reader
# ============================================================
def load_env(env_path: Path) -> dict:
    """Manually parse .env file (handles BOM, spaces, quotes)"""
    env = {}
    if not env_path.exists():
        return env
    
    raw = env_path.read_bytes()
    if raw.startswith(b'\xef\xbb\xbf'):
        raw = raw[3:]
    
    text = raw.decode('utf-8', errors='ignore')
    
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        if '=' in line:
            k, v = line.split('=', 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    
    return env


# ============================================================
# Load .env
# ============================================================
env_path = Path(__file__).resolve().parent / ".env"
env = load_env(env_path)

SUPABASE_URL = env.get("https://cuuflutdgkchqtdmudls.supabase.co")
SUPABASE_ANON_KEY = env.get("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1dWZsdXRkZ2tjaHF0ZG11ZGxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTExODMyMDEsImV4cCI6MjEwNjc1OTIwMX0.8liT7VDjSfF7jK8e-6JIY8YGV776Th1mQZFXwZGo5eA")

# ============================================================
# Admin credentials
# ============================================================
ADMIN_EMAIL = "sheeshamfurns@gmail.com"
ADMIN_PASSWORD = "@sheesham-furns123"  # ⚠️ Apna password yahan daalo


def main():
    print("=" * 60)
    print("  SHEESHAM FURNS - Admin Login Test")
    print("=" * 60)
    print()

    if not SUPABASE_URL:
        print("❌ SUPABASE_URL missing")
        return
    if not SUPABASE_ANON_KEY:
        print("❌ SUPABASE_ANON_KEY missing")
        return
    if ADMIN_PASSWORD == "@sheesham-furns123":
        print("❌ Please set ADMIN_PASSWORD (line 45)")
        return

    print(f"🌐 URL:   {SUPABASE_URL}")
    print(f"📧 Email: {ADMIN_EMAIL}")
    print()

    # Create client
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)
    except Exception as e:
        print(f"❌ Failed to create client: {e}")
        return

    # Sign in
    print("🔐 Logging in...")
    try:
        response = supabase.auth.sign_in_with_password({
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD,
        })
    except Exception as e:
        print(f"❌ Login failed: {e}")
        return

    if not response.session or not response.session.access_token:
        print("❌ No session returned")
        return

    token = response.session.access_token
    user = response.user

    print()
    print("✅ Login successful!")
    print()
    print(f"👤 User ID: {user.id}")
    print(f"📧 Email:   {user.email}")
    print()
    print("=" * 60)
    print("  ACCESS TOKEN (copy this):")
    print("=" * 60)
    print()
    print(token)
    print()
    print("=" * 60)
    print()


if __name__ == "__main__":
    main()