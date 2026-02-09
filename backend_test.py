import requests
import sys
import time
from datetime import datetime

class SentinelAPITester:
    def __init__(self, base_url="https://sentinel-x-auditor.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")

            return success, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_sentinel_status(self):
        """Test sentinel status endpoint"""
        success, response = self.run_test(
            "Sentinel Status",
            "GET",
            "api/sentinel/status",
            200
        )
        if success:
            print(f"   Thinking Level: {response.get('thinking_level', 'N/A')}")
            print(f"   Active: {response.get('active', 'N/A')}")
        return success, response

    def test_sentinel_cycles(self):
        """Test sentinel cycles endpoint"""
        success, response = self.run_test(
            "Sentinel Cycles",
            "GET", 
            "api/sentinel/cycles",
            200
        )
        if success:
            print(f"   Cycles returned: {len(response) if isinstance(response, list) else 0}")
        return success, response

    def test_target_products(self):
        """Test target products endpoint"""
        success, response = self.run_test(
            "Target Products",
            "GET",
            "api/target/products", 
            200
        )
        if success:
            print(f"   Products returned: {len(response) if isinstance(response, list) else 0}")
        return success, response

    def test_target_user_profile(self):
        """Test target user profile endpoint"""
        success, response = self.run_test(
            "Target User Profile",
            "GET",
            "api/target/users/me",
            200
        )
        return success, response

    def test_chaos_config_get(self):
        """Test chaos config get endpoint"""
        success, response = self.run_test(
            "Chaos Config Get",
            "GET",
            "api/target/chaos/config",
            200
        )
        if success:
            print(f"   Chaos Active: {response.get('is_active', 'N/A')}")
        return success, response

    def test_chaos_config_post(self):
        """Test chaos config post endpoint"""
        chaos_data = {
            "is_active": True,
            "latency_ms": 1000,
            "error_rate": 0.3,
            "broken_components": ["test_component"]
        }
        success, response = self.run_test(
            "Chaos Config Post",
            "POST",
            "api/target/chaos/config",
            200,
            data=chaos_data
        )
        return success, response

def main():
    print("🚀 Starting Sentinel-X API Tests...")
    tester = SentinelAPITester()

    # Test core sentinel endpoints
    status_success, status_data = tester.test_sentinel_status()
    cycles_success, cycles_data = tester.test_sentinel_cycles()
    
    # Test target app endpoints
    products_success, _ = tester.test_target_products()
    user_success, _ = tester.test_target_user_profile()
    
    # Test chaos endpoints
    chaos_get_success, _ = tester.test_chaos_config_get()
    chaos_post_success, _ = tester.test_chaos_config_post()

    # Print results
    print(f"\n📊 Backend API Tests: {tester.tests_passed}/{tester.tests_run} passed")
    
    # Check critical functionality
    critical_tests = [status_success, cycles_success]
    if all(critical_tests):
        print("✅ Critical sentinel endpoints working")
        return 0
    else:
        print("❌ Critical sentinel endpoints failing")
        return 1

if __name__ == "__main__":
    sys.exit(main())