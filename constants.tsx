
export const HACKER_SCRIPT = `
#include <iostream>
#include <vector>
#include <string>
#include <crypto/rsa.h>

/* INITIALIZING KERNEL BYPASS SEQUENCE */
void bypass_firewall(string target_ip) {
    cout << "[!] Target acquired: " << target_ip << endl;
    cout << "[*] Injecting SQL payload..." << endl;
    for(int i=0; i<100; i+=10) {
        cout << "    [+] Buffer Overflow sequence: " << i << "%" << endl;
    }
    cout << "[SUCCESS] Entry point established at 0x7ffd98b3" << endl;
}

/* DECRYPTING RSA 2048 HANDSHAKE */
async function crackRSA(publicKey) {
    const primes = await factorize(publicKey);
    const d = computePrivateExponent(primes.p, primes.q, publicKey.e);
    console.log("RSA Private Key Recovered: " + d.toHex());
    return d;
}

/* MAIN ACCESS ROUTINE */
int main() {
    System.Security.Disable("Windows Defender");
    System.Security.Disable("CrowdStrike Falcon");
    
    Network.Scan("192.168.1.*");
    Database.Exfiltrate("UserCredentials");
    Database.Exfiltrate("BankSchedules");
    
    while(true) {
        cout << "FETCHING PACKETS FROM LOCALHOST..." << endl;
        cout << ">> SRC: 10.0.0.1 | DEST: EXTERNAL_DB | PKT: [ENCRYPTED]" << endl;
    }
    return 0;
}

// ACCESSING MAINFRAME NODES...
// NODES DISCOVERED: 14
// LATENCY: 12ms
// PACKET LOSS: 0%

// OVERRIDING ENCRYPTION PROTOCOLS
// [####################] 100%

// SYSTEM VULNERABILITY DETECTED: CVE-2024-38106
// EXPLOITING...
// ROOT ACCESS GRANTED.

// WELCOME, OPERATOR.
`;

export const WARNING_MESSAGES = [
  { title: "SYSTEM BREACH", message: "Unauthorized access detected in Kernel Space.", type: 'danger' as const },
  { title: "MALWARE DETECTED", message: "Worm.Win32.Flame.A is spreading through local sockets.", type: 'warning' as const },
  { title: "DATA EXFILTRATION", message: "4.2GB of /home/user sent to remote server.", type: 'info' as const },
  { title: "GPU OVERHEAT", message: "Mining Rig detected. Temperature: 98°C", type: 'danger' as const },
  { title: "FIREWALL BYPASSED", message: "Port 80/443 overridden by Proxy Injector.", type: 'warning' as const },
];
