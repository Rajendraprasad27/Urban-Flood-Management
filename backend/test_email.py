import pandas as pd
from alerts import send_flood_alert

def trigger_test_email():
    print("Triggering manual test email alert...")
    
    # Create dummy data for a high-risk ward
    test_data = pd.DataFrame([{
        "Ward": "Test Ward (Whitefield)",
        "Zone": "Mahadevapura",
        "PredictedRiskLevel": "Critical",
        "PredictedRiskScore": 3.95
    }])
    
    # Attempt to send
    send_flood_alert(test_data)

if __name__ == "__main__":
    trigger_test_email()
