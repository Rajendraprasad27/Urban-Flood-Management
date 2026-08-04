from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
import pandas as pd
import time
import os
import datetime
import subprocess

zones = [
    {"id": "01", "name": "Mahadevapura Zone"},
    {"id": "01", "name": "Bommanahalli Zone"},
    {"id": "01", "name": "East Zone"},
    {"id": "01", "name": "South Zone"},
    {"id": "01", "name": "West Zone"},
    {"id": "01", "name": "Dasarahalli Zone"},
    {"id": "01", "name": "Rajarajeshwarinagar Zone"},
    {"id": "01", "name": "Yelahanka Zone"},
]

def calculate_risk(rainfall):
    if rainfall >= 100:
        return "Critical"
    elif rainfall >= 60:
        return "High"
    elif rainfall >= 30:
        return "Medium"
    return "Low"

def scrape_zone(zone):
    url = f"https://bengalurumeghasandesha.in/banglore/zones.php?id={zone['id']}&zone={zone['name'].replace(' ', '%20')}"
    print(f"\nScraping {zone['name']}")

    options = webdriver.ChromeOptions()
    options.add_argument("--headless")
    options.add_argument("--disable-gpu")
    options.add_argument("--no-sandbox")

    driver = webdriver.Chrome(
        service=Service(ChromeDriverManager().install()),
        options=options
    )

    try:
        driver.get(url)
        time.sleep(10)

        chart_data = driver.execute_script("""
            function findForecastChart() {
                if (typeof Chart !== 'undefined') {
                    if (Chart.instances) {
                        for (let key in Chart.instances) {
                            let c = Chart.instances[key];
                            if (c.data && c.data.datasets && c.data.datasets.length >= 4) return c;
                        }
                    }
                    let canvases = document.querySelectorAll('canvas');
                    for (let canvas of canvases) {
                        let c = Chart.getChart ? Chart.getChart(canvas) : (canvas.chart || canvas.__chartist__);
                        if (c && c.data && c.data.datasets && c.data.datasets.length >= 4) return c;
                    }
                }
                if (typeof Chart !== 'undefined' && Chart.instances) {
                    for (let key in Chart.instances) {
                        let c = Chart.instances[key];
                        if (c.data && c.data.labels && c.data.labels.length > 0) return c;
                    }
                }
                return null;
            }
            let chart = findForecastChart();
            if (!chart) return null;
            return {
                labels: chart.data.labels,
                datasets: chart.data.datasets.map(d => d.data)
            };
        """)

        if not chart_data or not chart_data.get('labels'):
            print(f"No chart data found for {zone['name']}")
            return []

        labels = chart_data['labels']
        datasets = chart_data['datasets']

        if len(datasets) < 4:
            print(f"Not enough datasets found for {zone['name']}")
            return []

        temperature = datasets[0]
        humidity = datasets[1]
        rainfall = datasets[2]
        windspeed = datasets[3]

        data = []
        for i in range(len(labels)):
            try:
                r_val = float(rainfall[i]) if i < len(rainfall) else 0.0
                t_val = float(temperature[i]) if i < len(temperature) else 0.0
                h_val = float(humidity[i]) if i < len(humidity) else 0.0
                w_val = float(windspeed[i]) if i < len(windspeed) else 0.0
                risk = calculate_risk(r_val)
                data.append({
                    "Zone": zone["name"],
                    "Ward": labels[i],
                    "Temperature": t_val,
                    "Humidity": h_val,
                    "Rainfall": r_val,
                    "WindSpeed": w_val,
                    "FloodRisk": risk
                })
            except Exception as e:
                print(f"Error processing ward {labels[i]}: {e}")
        return data

    except Exception as e:
        print(f"Error scraping {zone['name']}: {e}")
        return []
    finally:
        driver.quit()

def scrape_all_zones():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(script_dir, "../../data/processed/live_rainfall.csv")
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    while True:
        current_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print(f"\n--- Starting Scrape at {current_time} ---")
        all_data = []

        for zone in zones:
            try:
                zone_data = scrape_zone(zone)
                for record in zone_data:
                    record["Timestamp"] = current_time
                all_data.extend(zone_data)
            except Exception as e:
                print(f"Error in {zone['name']}: {e}")

        if all_data:
            df = pd.DataFrame(all_data)
            cols = ["Timestamp"] + [c for c in df.columns if c != "Timestamp"]
            df = df[cols]
            df.to_csv(output_path, index=False)
            print(f"\nWard-wise data saved to {output_path}")
            
            # TRIGGER AUTOMATED PIPELINE
            print("\nTriggering Data Merge & ML Training Pipeline...")
            try:
                # Use absolute paths for the scripts
                subprocess.run(["python", os.path.join(script_dir, "../merge_data.py")], check=True)
                subprocess.run(["python", os.path.join(script_dir, "../train_model.py")], check=True)
                print("Neural Pipeline completed successfully.")
            except Exception as e:
                print(f"Error triggering pipeline: {e}")
        else:
            print("\nNo data collected in this run.")

        next_run = (datetime.datetime.now() + datetime.timedelta(minutes=15)).strftime('%H:%M:%S')
        print(f"\nSleeping for 15 minutes... (Next run at {next_run})")
        time.sleep(15 * 60)

if __name__ == "__main__":
    scrape_all_zones()