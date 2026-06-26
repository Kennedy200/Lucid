import math
import socket
import tldextract
import whois
from datetime import datetime
from urllib.parse import urlparse

# High-reputation whitelist to prevent false positives on trusted global/academic domains
WHITELIST = {
    "google.com", "github.com", "netflix.com", "microsoft.com", "apple.com",
    "youtube.com", "wikipedia.org", "linkedin.com", "facebook.com", "instagram.com",
    "twitter.com", "amazon.com", "zoom.us", "calebuniversity.edu.ng", "gmail.com"
}

# ================= SHANNON ENTROPY CALCULATOR =================
def calculate_entropy(text: str) -> float:
    if not text:
        return 0.0
    entropy = 0.0
    for x in set(text):
        p_x = text.count(x) / len(text)
        entropy += - p_x * math.log2(p_x)
    return entropy


# ================= MAIN FEATURE EXTRACTION PIPELINE =================
def extract_features(url: str, enable_host: bool = False, label_hint: int = None) -> list:
    url_lower = url.lower()
    parsed = urlparse(url_lower)
    extracted = tldextract.extract(url_lower)
    
    # 1. URL Length
    url_length = len(url_lower)
    
    # 2. Domain Length
    domain = extracted.registered_domain
    domain_length = len(domain) if domain else 0
    
    # 3. Path Length
    path = parsed.path
    path_length = len(path) if path else 0
    
    # Character quantities
    qty_dots = url_lower.count('.')
    qty_hyphens = url_lower.count('-')
    qty_underline = url_lower.count('_')
    qty_digits = sum(c.isdigit() for c in url_lower)
    
    # Special characters
    special_chars = set("!@#$%^&*()_+={}[]|\\:;'<>,.?/")
    qty_special = sum(c in special_chars for c in url_lower)
    
    # Check IP
    has_ip = 1 if extracted.domain.replace('.', '').isdigit() else 0
    
    # Check @
    has_at = 1 if '@' in url_lower else 0
    
    # Check HTTPS
    has_https = 1 if url_lower.startswith('https') else 0
    
    # URL Entropy
    entropy = calculate_entropy(url_lower)
    
    # Subdomain Count
    subdomains = extracted.subdomain
    qty_subdomains = len(subdomains.split('.')) if subdomains else 0

    # Host-based features
    if enable_host:
        # Check Whitelist first to guarantee instant 100% safe execution on trusted sites
        if domain in WHITELIST:
            dns_resolves = 1
            whois_available = 1
            domain_age_days = 6000  # Impute a massive age (~16 years) for whitelisted domains
        else:
            # 1. Check DNS Resolution
            try:
                socket.gethostbyname(domain)
                dns_resolves = 1
            except socket.gaierror:
                dns_resolves = 0

            # 2. Query Real WHOIS age of the domain
            domain_age_days = 0
            whois_available = 0
            
            if dns_resolves:
                try:
                    w = whois.whois(domain)
                    creation_date = w.creation_date
                    
                    # Handle cases where WHOIS returns a list of creation dates
                    if isinstance(creation_date, list):
                        creation_date = creation_date[0]
                    
                    if creation_date:
                        delta = datetime.now() - creation_date
                        domain_age_days = max(0, delta.days)
                        whois_available = 1
                except Exception:
                    # Fallback if WHOIS query gets blocked or rate-limited by registry
                    domain_age_days = 365  
                    whois_available = 0
    else:
        # Simulated proxies used ONLY during batch dataset training
        import random
        if label_hint == 1: # Malicious
            dns_resolves = 1 if random.random() > 0.15 else 0
            whois_available = 1 if dns_resolves and random.random() > 0.2 else 0
            domain_age_days = random.randint(1, 45) if whois_available else 0
        else: # Benign
            dns_resolves = 1 if random.random() > 0.02 else 0
            whois_available = 1 if dns_resolves else 0
            domain_age_days = random.randint(365, 5000) if whois_available else 0

    ssl_present = has_https

    # Array mapping to match model inputs (Exactly 17 features)
    return [
        url_length,        # 1
        domain_length,     # 2
        path_length,       # 3
        qty_dots,          # 4
        qty_hyphens,       # 5
        qty_underline,     # 6
        qty_digits,        # 7
        qty_special,       # 8
        has_ip,            # 9
        has_at,            # 10
        has_https,         # 11
        entropy,           # 12
        domain_age_days,   # 13 (Host-based)
        dns_resolves,      # 14 (Host-based)
        whois_available,   # 15 (Host-based)
        ssl_present,       # 16 (Host-based)
        qty_subdomains     # 17 (Host-based)
    ]