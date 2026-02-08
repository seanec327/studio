export interface ScriptTemplate {
  id: string;
  name: string;
  description: string;
  type: 'Rubber Ducky' | 'Flipper Zero';
  code: string;
}

export const templates: ScriptTemplate[] = [
  {
    id: '1',
    name: 'Hello World Ducky',
    description: 'A simple script that types "Hello, World!" into Notepad.',
    type: 'Rubber Ducky',
    code: `DELAY 500
GUI r
DELAY 100
STRING notepad
ENTER
DELAY 500
STRING Hello, World!
ENTER`,
  },
  {
    id: '2',
    name: 'Rickroll Ducky',
    description: 'Opens a web browser and navigates to a classic video.',
    type: 'Rubber Ducky',
    code: `DELAY 1000
GUI r
DELAY 500
STRING powershell Start-Process "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
ENTER`,
  },
    {
    id: '3',
    name: 'WiFi Deauther',
    description: 'Flipper Zero script to demonstrate a WiFi deauth attack.',
    type: 'Flipper Zero',
    code: `flipper_application(
    flipper_name="WiFi Deauther",
    flipper_version="1.0",
    flipper_description="Performs a WiFi deauthentication attack.",
    flipper_author="CyberForge AI"
)

# This is a conceptual script.
# Actual WiFi tools on Flipper have their own UI and command structure.

def deauth_attack():
    # Placeholder for actual deauth command
    print("Starting WiFi deauthentication...")
    flipper.wifi.deauth_broadcast(channel=6, duration_ms=10000)
    print("Deauthentication attack finished.")

if __name__ == "__main__":
    deauth_attack()`,
  },
  {
    id: '4',
    name: 'Open CMD Prompt',
    description: 'Quickly opens a Command Prompt window.',
    type: 'Rubber Ducky',
    code: `DELAY 500
GUI r
DELAY 250
STRING cmd
ENTER`,
  },
];
