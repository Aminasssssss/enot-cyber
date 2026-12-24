window.ENOTT=[
 {
  "id": "m1",
  "module": 14,
  "type": "single",
  "question": "An ACL contains these lines in order:\n10 deny 10.1.1.0 0.0.0.255\n20 permit host 10.1.1.5\n30 permit any\nWhat happens to a packet from 10.1.1.5?",
  "options": [
   "It is denied, because line 10 matches first.",
   "It is permitted, because line 20 is more specific.",
   "It is permitted, because line 30 matches all hosts.",
   "It is denied, because of the implicit deny at the end."
  ],
  "correct": [
   0
  ],
  "explanation": "An ACL is read from top to bottom and stops at the first match. Line 10 already covers 10.1.1.5, so line 20 is never checked.",
  "image": null,
  "set": 1
 },
 {
  "id": "m2",
  "module": 14,
  "type": "single",
  "question": "Which wildcard mask matches all hosts in the network 172.16.16.0/20?",
  "options": [
   "0.0.15.255",
   "0.0.16.255",
   "0.0.240.255",
   "255.255.240.0"
  ],
  "correct": [
   0
  ],
  "explanation": "The /20 mask is 255.255.240.0. Subtract it from 255.255.255.255 to get 0.0.15.255.",
  "image": null,
  "set": 1
 },
 {
  "id": "m3",
  "module": 14,
  "type": "single",
  "question": "Hosts in 192.168.5.0/24 must send DNS queries only to the server 10.0.0.53. Which ACE allows these queries?",
  "options": [
   "access-list 110 permit udp 192.168.5.0 0.0.0.255 host 10.0.0.53 eq 53",
   "access-list 110 permit udp host 10.0.0.53 eq 53 192.168.5.0 0.0.0.255",
   "access-list 110 permit udp 192.168.5.0 255.255.255.0 host 10.0.0.53 eq 53",
   "access-list 10 permit udp 192.168.5.0 0.0.0.255 host 10.0.0.53 eq 53"
  ],
  "correct": [
   0
  ],
  "explanation": "The order is protocol, source, destination, port. A wildcard mask is used, and the number must be from the extended range.",
  "image": null,
  "set": 1
 },
 {
  "id": "m4",
  "module": 15,
  "type": "single",
  "question": "A web server in the DMZ is compromised and tries to open a new connection to a database in the inside network. What should a typical firewall design do?",
  "options": [
   "Block it, because DMZ traffic to the inside is usually denied.",
   "Allow it, because the DMZ belongs to the same company.",
   "Allow it, because the server already passed the outside filter.",
   "Block it, because DMZ servers can never send any packets."
  ],
  "correct": [
   0
  ],
  "explanation": "The DMZ is separated so that a compromised public server cannot reach the inside network.",
  "image": null,
  "set": 1
 },
 {
  "id": "m5",
  "module": 15,
  "type": "single",
  "question": "A stateful firewall receives a TCP packet from the internet with the ACK flag set. No matching session exists in its state table. What does it do?",
  "options": [
   "Drops the packet as not part of a known session.",
   "Permits the packet, because ACK proves a session exists.",
   "Permits the packet and creates a new session for it.",
   "Sends the packet to a DNS server for verification."
  ],
  "correct": [
   0
  ],
  "explanation": "A stateful firewall checks the state table, not only the flags. A packet without a session is dropped, unlike with a simple established ACL.",
  "image": null,
  "set": 1
 },
 {
  "id": "m6",
  "module": 15,
  "type": "single",
  "question": "A company wants to allow a social network but block its built-in chat, although both use HTTPS on port 443. Which firewall feature makes this possible?",
  "options": [
   "Application awareness and control in an NGFW",
   "Port filtering in a stateless firewall",
   "Source address filtering in a standard ACL",
   "Address translation on the edge router"
  ],
  "correct": [
   0
  ],
  "explanation": "Both functions use the same port, so only a firewall that recognizes applications can separate them.",
  "image": null,
  "set": 1
 },
 {
  "id": "m7",
  "module": 16,
  "type": "single",
  "question": "Interface G0/0 belongs to the zone INSIDE. Interface G0/1 is not assigned to any zone. What happens to traffic between them?",
  "options": [
   "It is dropped.",
   "It is permitted without inspection.",
   "It is inspected by the default policy.",
   "It is permitted only from G0/0 to G0/1."
  ],
  "correct": [
   0
  ],
  "explanation": "Traffic between a zone member and an interface without a zone is always dropped.",
  "image": null,
  "set": 1
 },
 {
  "id": "m8",
  "module": 16,
  "type": "single",
  "question": "In a ZPF policy, traffic from INSIDE to OUTSIDE uses the pass action instead of inspect. Users say that replies do not come back. Why?",
  "options": [
   "Pass does not track state, so replies need their own policy.",
   "Pass encrypts the traffic, so replies cannot be read.",
   "Pass works only for traffic inside a single zone.",
   "Pass drops all packets after the first one."
  ],
  "correct": [
   0
  ],
  "explanation": "Pass works in one direction only. Inspect tracks the session and allows the return traffic automatically.",
  "image": null,
  "set": 1
 },
 {
  "id": "m9",
  "module": 16,
  "type": "single",
  "question": "A packet crosses a zone pair but matches none of the configured class maps in the policy map. What happens to it by default?",
  "options": [
   "It falls into class-default and is dropped.",
   "It falls into class-default and is inspected.",
   "It is sent to the self zone for a decision.",
   "It is passed, because no class map denies it."
  ],
  "correct": [
   0
  ],
  "explanation": "Unmatched traffic goes to class-default, and its default action is drop.",
  "image": null,
  "set": 1
 },
 {
  "id": "m10",
  "module": 17,
  "type": "single",
  "question": "Malware inside a virtual machine breaks its isolation and runs commands on the hypervisor. What is this attack called?",
  "options": [
   "VM escape",
   "VM sprawl",
   "VM migration",
   "VM snapshot"
  ],
  "correct": [
   0
  ],
  "explanation": "In a VM escape the attacker leaves the guest system and can reach the host and other virtual machines.",
  "image": null,
  "set": 1
 },
 {
  "id": "m11",
  "module": 17,
  "type": "single",
  "question": "An audit finds 60 virtual machines that nobody remembers creating. They have no owner and no updates. What is this problem called?",
  "options": [
   "VM sprawl",
   "VM escape",
   "Hyperjacking",
   "Cloud bursting"
  ],
  "correct": [
   0
  ],
  "explanation": "VM sprawl means that the number of VMs grows without control, and forgotten machines stay unpatched.",
  "image": null,
  "set": 1
 },
 {
  "id": "m12",
  "module": 17,
  "type": "single",
  "question": "What is the key difference between containers and virtual machines?",
  "options": [
   "Containers share the host OS kernel, while each VM runs its own OS.",
   "Containers need a separate physical server, while VMs share one.",
   "Containers run a full guest OS, while VMs run only an application.",
   "Containers work only in public clouds, while VMs work anywhere."
  ],
  "correct": [
   0
  ],
  "explanation": "Containers are lighter because they share the kernel. This also makes their isolation weaker than that of VMs.",
  "image": null,
  "set": 1
 },
 {
  "id": "m13",
  "module": 18,
  "type": "single",
  "question": "A site publishes a file and its SHA-256 hash on the same page. An attacker takes control of the page. Why is the hash no longer enough?",
  "options": [
   "The attacker can replace both the file and the hash.",
   "The attacker can decrypt the hash to get the file.",
   "SHA-256 is broken and gives the same hash for all files.",
   "A hash protects confidentiality but not integrity."
  ],
  "correct": [
   0
  ],
  "explanation": "A plain hash does not prove who created it. A digital signature is needed to confirm the origin.",
  "image": null,
  "set": 1
 },
 {
  "id": "m14",
  "module": 18,
  "type": "single",
  "question": "Alice sends Bob a digitally signed contract. Which key does Bob use to verify the signature?",
  "options": [
   "Alice's public key",
   "Alice's private key",
   "Bob's public key",
   "Bob's private key"
  ],
  "correct": [
   0
  ],
  "explanation": "Alice signs with her private key, so anyone can verify the signature with her public key.",
  "image": null,
  "set": 1
 },
 {
  "id": "m15",
  "module": 18,
  "type": "single",
  "question": "Two hosts use Diffie-Hellman without any authentication. Which attack is still possible?",
  "options": [
   "A man-in-the-middle attack",
   "A dumpster diving attack",
   "A birthday attack on the salt",
   "A MAC address table overflow"
  ],
  "correct": [
   0
  ],
  "explanation": "Diffie-Hellman agrees on a shared key but does not prove identity. An attacker can create a separate key with each side.",
  "image": null,
  "set": 1
 },
 {
  "id": "m16",
  "module": 18,
  "type": "single",
  "question": "In the OpenSSL lab, the -a option is added when a file is encrypted with AES-256-CBC. What does this option do?",
  "options": [
   "Encodes the encrypted output as Base64 text",
   "Adds a second layer of AES encryption",
   "Authenticates the user before encryption",
   "Applies the encryption to all files in the folder"
  ],
  "correct": [
   0
  ],
  "explanation": "Base64 turns binary output into readable characters, for example for email. It is encoding and adds no security.",
  "image": null,
  "set": 1
 },
 {
  "id": "m17",
  "module": 19,
  "type": "single",
  "question": "An attacker changes the time on the NTP server of a company. How does this make the investigation harder?",
  "options": [
   "Log timestamps no longer match, so events are hard to correlate.",
   "Log files become encrypted, so analysts cannot open them.",
   "Firewalls stop filtering, because rules depend on NTP packets.",
   "Hosts lose their IP addresses, so they disappear from the logs."
  ],
  "correct": [
   0
  ],
  "explanation": "Logs from different devices are compared by time. Wrong time breaks the order of events.",
  "image": null,
  "set": 1
 },
 {
  "id": "m18",
  "module": 19,
  "type": "single",
  "question": "Why does the wide use of HTTPS create a problem for security monitoring?",
  "options": [
   "Malware inside encrypted traffic cannot be seen without decryption.",
   "HTTPS traffic does not pass through firewalls or sensors.",
   "HTTPS removes the source and destination IP addresses.",
   "HTTPS traffic is always slower, so sensors skip it."
  ],
  "correct": [
   0
  ],
  "explanation": "Encryption hides the payload from the sensors too. The IP addresses and the traffic volume remain visible.",
  "image": null,
  "set": 1
 },
 {
  "id": "m19",
  "module": 20,
  "type": "single",
  "question": "A syslog message has the PRI value 165. What are its facility and severity?",
  "options": [
   "Facility 20, severity 5",
   "Facility 5, severity 20",
   "Facility 16, severity 5",
   "Facility 21, severity 3"
  ],
  "correct": [
   0
  ],
  "explanation": "PRI = facility x 8 + severity. 165 = 20 x 8 + 5.",
  "image": null,
  "set": 1
 },
 {
  "id": "m20",
  "module": 20,
  "type": "single",
  "question": "NetFlow shows that a workstation sent 40 GB to an unknown external address at 03:00. What can NetFlow NOT tell the analyst?",
  "options": [
   "Which files were inside the transferred data",
   "Which IP addresses took part in the transfer",
   "How many bytes and packets were sent",
   "Which ports and protocol were used"
  ],
  "correct": [
   0
  ],
  "explanation": "NetFlow stores metadata about the flow. The content is available only in a full packet capture.",
  "image": null,
  "set": 1
 },
 {
  "id": "m21",
  "module": 20,
  "type": "single",
  "question": "A file-sharing application uses port 443 to look like ordinary web traffic. How does Cisco AVC recognize it?",
  "options": [
   "By analyzing application behavior at Layers 3 to 7",
   "By checking only the destination port number",
   "By comparing the MAC address with a block list",
   "By asking the user to confirm the application"
  ],
  "correct": [
   0
  ],
  "explanation": "AVC uses NBAR2 to identify an application by its traffic features, so changing the port does not hide it.",
  "image": null,
  "set": 1
 },
 {
  "id": "m22",
  "module": 21,
  "type": "single",
  "question": "Which traffic is matched by a Snort rule with this header?\nalert tcp $EXTERNAL_NET any -> $HOME_NET 22",
  "options": [
   "Inbound TCP traffic to port 22 of internal hosts",
   "Outbound TCP traffic from port 22 of internal hosts",
   "Inbound UDP traffic to any port of internal hosts",
   "All TCP traffic between two internal hosts"
  ],
  "correct": [
   0
  ],
  "explanation": "The arrow shows the direction from source to destination. The source port is any, and the destination port is 22, used by SSH.",
  "image": null,
  "set": 1
 },
 {
  "id": "m23",
  "module": 21,
  "type": "single",
  "question": "Which five values form the 5-tuple that an analyst uses to follow a session?",
  "options": [
   "Source IP, source port, destination IP, destination port, protocol",
   "Source MAC, destination MAC, VLAN, port, protocol",
   "Username, password, source IP, time, protocol",
   "Source IP, destination IP, hash, severity, signature ID"
  ],
  "correct": [
   0
  ],
  "explanation": "These five values identify one conversation in NetFlow, firewall logs, and packet captures.",
  "image": null,
  "set": 1
 },
 {
  "id": "m24",
  "module": 21,
  "type": "single",
  "question": "An analyst cannot be sure that an exploit will succeed, because the attacker may choose random ports. The analyst estimates how likely the attack is. Which type of analysis is this?",
  "options": [
   "Probabilistic",
   "Deterministic",
   "Retrospective",
   "Signature-based"
  ],
  "correct": [
   0
  ],
  "explanation": "Probabilistic analysis estimates the chance of an event. Deterministic analysis works with facts that are known in advance.",
  "image": null,
  "set": 1
 },
 {
  "id": "m25",
  "module": 22,
  "type": "single",
  "question": "A company in the EU discovers a serious leak of personal data. Within what time must it notify the supervisory authority under the GDPR?",
  "options": [
   "72 hours",
   "24 hours",
   "14 days",
   "30 days"
  ],
  "correct": [
   0
  ],
  "explanation": "Article 33 of the GDPR gives 72 hours after the company becomes aware of the breach, where feasible.",
  "image": null,
  "set": 1
 },
 {
  "id": "m26",
  "module": 22,
  "type": "single",
  "question": "A university sends employee data to an outside firm, which calculates salaries strictly by the instructions of the university. What is the role of this firm?",
  "options": [
   "Data processor",
   "Data controller",
   "Data owner",
   "Data protection officer"
  ],
  "correct": [
   0
  ],
  "explanation": "The processor handles data on behalf of the controller. The university decides the purpose, so it is the controller.",
  "image": null,
  "set": 1
 },
 {
  "id": "m27",
  "module": 23,
  "type": "single",
  "question": "Nmap reports that port 3389 is filtered. What does this mean?",
  "options": [
   "A firewall or filter prevents Nmap from determining the port state.",
   "The port is open, and a service is accepting connections.",
   "The port is closed, and the host answered with a RST packet.",
   "The port is reserved, and it cannot be used by any service."
  ],
  "correct": [
   0
  ],
  "explanation": "No useful reply arrived because something blocks the probes. A closed port normally answers with RST.",
  "image": null,
  "set": 1
 },
 {
  "id": "m28",
  "module": 23,
  "type": "single",
  "question": "A tester receives a normal user account and part of the network documentation before the test. Which type of penetration test is this?",
  "options": [
   "Gray box",
   "Black box",
   "White box",
   "Blue box"
  ],
  "correct": [
   0
  ],
  "explanation": "Black box means no information, white box means full information, and gray box is between them.",
  "image": null,
  "set": 1
 },
 {
  "id": "m29",
  "module": 23,
  "type": "single",
  "question": "Nmap found that port 80 is open. Which option helps to find out the exact web server software and its version?",
  "options": [
   "-sV",
   "-sn",
   "-p-",
   "-T4"
  ],
  "correct": [
   0
  ],
  "explanation": "-sV probes open ports to detect services and versions. -sn only discovers hosts, -p- scans all ports, and -T4 changes the speed.",
  "image": null,
  "set": 1
 },
 {
  "id": "m30",
  "module": 24,
  "type": "single",
  "question": "Two organizations exchange threat data automatically. STIX describes the data. What is the role of TAXII?",
  "options": [
   "It transports the data over HTTPS.",
   "It encrypts the disks where the data is stored.",
   "It assigns a severity score to each threat.",
   "It removes malware found on the endpoints."
  ],
  "correct": [
   0
  ],
  "explanation": "STIX is the format of the information, and TAXII is the protocol used to exchange it.",
  "image": null,
  "set": 1
 },
 {
  "id": "m31",
  "module": 24,
  "type": "single",
  "question": "How do indicators of attack (IOA) differ from indicators of compromise (IOC)?",
  "options": [
   "IOAs focus on attacker behavior and goals, while IOCs are evidence left behind.",
   "IOAs are hashes and IP addresses, while IOCs describe attacker motivation.",
   "IOAs appear only after recovery, while IOCs appear before an attack.",
   "IOAs apply to networks only, while IOCs apply to endpoints only."
  ],
  "correct": [
   0
  ],
  "explanation": "An IOC is a trace, such as a file hash or an IP address. An IOA helps to notice the attack while it is developing.",
  "image": null,
  "set": 1
 },
 {
  "id": "m32",
  "module": 24,
  "type": "single",
  "question": "Different scanners and reports use the same name, such as CVE-2021-44228, for one flaw. What is the purpose of CVE identifiers?",
  "options": [
   "To give each publicly known vulnerability one common name",
   "To show how much money the vulnerability can cost",
   "To provide a ready patch for each vulnerability",
   "To list the attackers who use the vulnerability"
  ],
  "correct": [
   0
  ],
  "explanation": "CVE gives a common name. The severity is rated separately with CVSS.",
  "image": null,
  "set": 1
 },
 {
  "id": "m33",
  "module": 25,
  "type": "single",
  "question": "A CVSS vector contains AV:N/PR:N/UI:N. What does this say about the vulnerability?",
  "options": [
   "It can be exploited remotely, without privileges or user action.",
   "It needs physical access, but no password or user action.",
   "It can be exploited only by an administrator in the local network.",
   "It has no impact on confidentiality, integrity, or availability."
  ],
  "correct": [
   0
  ],
  "explanation": "AV:N means network, PR:N means no privileges required, and UI:N means no user interaction.",
  "image": null,
  "set": 1
 },
 {
  "id": "m34",
  "module": 25,
  "type": "single",
  "question": "The server profile lists open ports 80 and 443. Today the server also listens on port 4444. What should the analyst do first?",
  "options": [
   "Investigate, because this deviates from the baseline.",
   "Ignore it, because open ports change every day.",
   "Add port 4444 to the profile and close the alert.",
   "Delete the profile, because it is out of date."
  ],
  "correct": [
   0
  ],
  "explanation": "A profile exists to show deviations. An unexpected listening port may be a backdoor.",
  "image": null,
  "set": 1
 },
 {
  "id": "m35",
  "module": 25,
  "type": "single",
  "question": "In the vulnerability management life cycle, patches have just been installed. What is the next step?",
  "options": [
   "Verify that the vulnerabilities are really gone",
   "Discover all assets on the network",
   "Prioritize assets by business value",
   "Report the risk level to management"
  ],
  "correct": [
   0
  ],
  "explanation": "The cycle is Discover, Prioritize Assets, Assess, Report, Remediate, Verify.",
  "image": null,
  "set": 1
 },
 {
  "id": "m36",
  "module": 26,
  "type": "single",
  "question": "An asset costs $500,000. The exposure factor is 20%, and the incident happens once every two years. A safeguard that fully removes this risk costs $70,000 a year. Is it financially justified?",
  "options": [
   "No, because the ALE is $50,000.",
   "Yes, because the ALE is $100,000.",
   "Yes, because the ALE is $200,000.",
   "No, because the ALE is $25,000."
  ],
  "correct": [
   0
  ],
  "explanation": "SLE = 500,000 x 0.2 = 100,000. ARO = 0.5. ALE = 100,000 x 0.5 = 50,000, which is less than 70,000.",
  "image": null,
  "set": 1
 },
 {
  "id": "m37",
  "module": 26,
  "type": "single",
  "question": "A login screen warns that all activity is recorded and violations will be prosecuted. Which type of control is this warning mainly?",
  "options": [
   "Deterrent",
   "Corrective",
   "Recovery",
   "Compensating"
  ],
  "correct": [
   0
  ],
  "explanation": "A deterrent control discourages the attacker but does not technically stop the action.",
  "image": null,
  "set": 1
 },
 {
  "id": "m38",
  "module": 27,
  "type": "single",
  "question": "According to the order of volatility in RFC 3227, which of these sources should be collected last?",
  "options": [
   "Archival backup media",
   "Contents of RAM",
   "ARP cache and routing table",
   "Temporary files"
  ],
  "correct": [
   0
  ],
  "explanation": "Evidence is collected from the most volatile to the least volatile. Backup media changes the slowest.",
  "image": null,
  "set": 1
 },
 {
  "id": "m39",
  "module": 27,
  "type": "single",
  "question": "In the Diamond Model, an analyst finds the domain name and the IP address that the malware used for command and control. Which feature of the model is this?",
  "options": [
   "Infrastructure",
   "Capability",
   "Victim",
   "Adversary"
  ],
  "correct": [
   0
  ],
  "explanation": "Infrastructure is what the attacker uses to communicate. The malware itself belongs to capability.",
  "image": null,
  "set": 1
 },
 {
  "id": "m40",
  "module": 27,
  "type": "single",
  "question": "A business can lose no more than 4 hours of data, but backups run once every 24 hours. Which requirement is not met?",
  "options": [
   "Recovery point objective (RPO)",
   "Recovery time objective (RTO)",
   "Mean time to repair (MTTR)",
   "Mean time between failures (MTBF)"
  ],
  "correct": [
   0
  ],
  "explanation": "RPO shows how much data can be lost, measured in time. RTO shows how fast the system must be restored.",
  "image": null,
  "set": 1
 },
 {
  "id": "m41",
  "module": 14,
  "type": "single",
  "question": "A named ACL has entries 10, 20 and 30. A new rule must be checked after entry 10 but before entry 20. What is the best way to add it?",
  "options": [
   "Enter the new rule with the sequence number 15.",
   "Add the new rule at the end of the list.",
   "Delete the ACL and reload the router.",
   "Apply a second ACL in the same direction."
  ],
  "correct": [
   0
  ],
  "explanation": "Sequence numbers let you insert a rule in the right place without rebuilding the list.",
  "image": null,
  "set": 2
 },
 {
  "id": "m42",
  "module": 14,
  "type": "single",
  "question": "An administrator applies an ACL with only one line: deny tcp any any eq 23. After that, users lose all access to the network. Why?",
  "options": [
   "The implicit deny blocks everything that was not permitted.",
   "Port 23 is used by all applications in the network.",
   "The deny action turns off the router interface.",
   "An extended ACL needs at least three lines to work."
  ],
  "correct": [
   0
  ],
  "explanation": "Every ACL ends with an invisible deny any. At least one permit line is needed to let traffic through.",
  "image": null,
  "set": 2
 },
 {
  "id": "m43",
  "module": 15,
  "type": "single",
  "question": "An infected PC attacks another PC in the same VLAN. Why does the edge firewall not stop this attack?",
  "options": [
   "The traffic never passes through the edge firewall.",
   "The edge firewall can filter only UDP traffic.",
   "The edge firewall trusts all infected devices.",
   "The attack uses public IP addresses only."
  ],
  "correct": [
   0
  ],
  "explanation": "A firewall filters only the traffic that goes through it. Host-based firewalls or segmentation help inside the network.",
  "image": null,
  "set": 2
 },
 {
  "id": "m44",
  "module": 15,
  "type": "single",
  "question": "A firewall policy follows the default deny principle. What does this mean?",
  "options": [
   "Everything is blocked except traffic that is explicitly allowed.",
   "Everything is allowed except traffic that is explicitly blocked.",
   "All outgoing traffic is blocked, and incoming traffic is allowed.",
   "All traffic is blocked at night and allowed during the day."
  ],
  "correct": [
   0
  ],
  "explanation": "Default deny is safer, because an unknown service stays closed until it is approved.",
  "image": null,
  "set": 2
 },
 {
  "id": "m45",
  "module": 15,
  "type": "single",
  "question": "An NGFW must inspect the content of HTTPS sessions of employees. What is needed for this to work without browser errors?",
  "options": [
   "Employee devices must trust the CA certificate of the firewall.",
   "Employees must send their passwords to the firewall.",
   "The firewall must know the private keys of all websites.",
   "All websites must stop using digital certificates."
  ],
  "correct": [
   0
  ],
  "explanation": "The firewall decrypts and re-encrypts the traffic with its own certificates, so the devices must trust its CA.",
  "image": null,
  "set": 2
 },
 {
  "id": "m46",
  "module": 16,
  "type": "single",
  "question": "Only one zone pair is configured: from INSIDE to OUTSIDE, with the inspect action. A host on the internet starts a new connection to an internal server. What happens?",
  "options": [
   "It is dropped, because no zone pair allows this direction.",
   "It is allowed, because a zone pair works in both directions.",
   "It is allowed, because inspect opens all internal ports.",
   "It is sent to the self zone and answered by the router."
  ],
  "correct": [
   0
  ],
  "explanation": "A zone pair is one-way. Inspect allows only the replies to sessions that started inside.",
  "image": null,
  "set": 2
 },
 {
  "id": "m47",
  "module": 16,
  "type": "single",
  "question": "What does the command show policy-map type inspect zone-pair sessions display?",
  "options": [
   "Active sessions that are tracked for the zone pairs",
   "Physical interfaces that have no IP address",
   "Users who are logged in to the router",
   "Entries of all standard and extended ACLs"
  ],
  "correct": [
   0
  ],
  "explanation": "The command helps to check that the policy really inspects the traffic.",
  "image": null,
  "set": 2
 },
 {
  "id": "m48",
  "module": 17,
  "type": "single",
  "question": "A developer uploads only a small function. It runs when a request arrives, and the provider manages all servers. What is this model called?",
  "options": [
   "Serverless computing",
   "Private cloud",
   "Bare-metal hosting",
   "Desktop virtualization"
  ],
  "correct": [
   0
  ],
  "explanation": "In serverless computing the customer is responsible mainly for the code, the data, and the access rights.",
  "image": null,
  "set": 2
 },
 {
  "id": "m49",
  "module": 17,
  "type": "single",
  "question": "Customer records leaked from a cloud storage folder that was open to everyone on the internet. What was the most likely cause?",
  "options": [
   "A wrong access configuration made by the customer",
   "A broken encryption algorithm of the provider",
   "A physical break-in at the data center",
   "A failure of the hypervisor on one host"
  ],
  "correct": [
   0
  ],
  "explanation": "Misconfiguration is a common cause of cloud data leaks. Access settings are the responsibility of the customer.",
  "image": null,
  "set": 2
 },
 {
  "id": "m50",
  "module": 17,
  "type": "single",
  "question": "Two virtual machines on the same physical host exchange traffic. The physical firewall does not see it. What solves this problem best?",
  "options": [
   "A virtual firewall and microsegmentation",
   "A faster physical network cable",
   "A longer password for the hypervisor",
   "A second physical power supply"
  ],
  "correct": [
   0
  ],
  "explanation": "Traffic inside the host never leaves it, so the filtering must also be virtual.",
  "image": null,
  "set": 2
 },
 {
  "id": "m51",
  "module": 18,
  "type": "single",
  "question": "Ten employees want to communicate in pairs using only symmetric encryption. Each pair needs its own key. How many keys are needed?",
  "options": [
   "45",
   "20",
   "90",
   "100"
  ],
  "correct": [
   0
  ],
  "explanation": "The number of pairs is n(n-1)/2 = 10 x 9 / 2 = 45. This is why key management is hard for symmetric encryption.",
  "image": null,
  "set": 2
 },
 {
  "id": "m52",
  "module": 18,
  "type": "single",
  "question": "Alice wants her message to be readable only by Bob and wants to prove that she wrote it. What should she do?",
  "options": [
   "Sign with her private key and encrypt with Bob's public key",
   "Sign with her public key and encrypt with Bob's private key",
   "Sign with Bob's public key and encrypt with her private key",
   "Sign with Bob's private key and encrypt with her public key"
  ],
  "correct": [
   0
  ],
  "explanation": "Her private key proves the author. Bob's public key guarantees that only Bob can decrypt the message.",
  "image": null,
  "set": 2
 },
 {
  "id": "m53",
  "module": 18,
  "type": "single",
  "question": "A user opens pay.example.com, but the certificate was issued only for shop.example.com. What will the browser do?",
  "options": [
   "Show a warning, because the name does not match.",
   "Open the page, because the domains look similar.",
   "Change the name in the certificate automatically.",
   "Ask the CA to issue a new certificate at once."
  ],
  "correct": [
   0
  ],
  "explanation": "The browser checks the name, the validity dates, and the chain of trust. A name mismatch is an error.",
  "image": null,
  "set": 2
 },
 {
  "id": "m54",
  "module": 18,
  "type": "single",
  "question": "One letter in a long document was changed. How will its SHA-256 hash change?",
  "options": [
   "It will become completely different.",
   "It will change in one character only.",
   "It will become one character longer.",
   "It will stay the same for small changes."
  ],
  "correct": [
   0
  ],
  "explanation": "This is the avalanche effect. The length of the hash always remains 256 bits.",
  "image": null,
  "set": 2
 },
 {
  "id": "m55",
  "module": 19,
  "type": "single",
  "question": "Why do attackers often target the syslog server after breaking into a network?",
  "options": [
   "To hide the traces of their actions",
   "To get free storage for their files",
   "To increase the speed of the network",
   "To learn the MAC address of the printer"
  ],
  "correct": [
   0
  ],
  "explanation": "If logs are deleted or blocked, it is much harder to notice and investigate the attack.",
  "image": null,
  "set": 2
 },
 {
  "id": "m56",
  "module": 19,
  "type": "single",
  "question": "NetFlow collected outside the network shows only the public address of the company. What does the analyst need to find the exact internal host?",
  "options": [
   "The NAT translation logs of the router",
   "The list of all public DNS servers",
   "The password of the external website",
   "The Wi-Fi name used by the company"
  ],
  "correct": [
   0
  ],
  "explanation": "With NAT many internal hosts share public addresses. Only the translation records show which host was behind a session.",
  "image": null,
  "set": 2
 },
 {
  "id": "m57",
  "module": 19,
  "type": "single",
  "question": "A sensor reports repeated test packets that a load balancer sends to several servers. What is the most likely explanation?",
  "options": [
   "Normal health probes that look suspicious",
   "A brute-force attack against the servers",
   "A DNS tunnel between the servers",
   "Data theft through the load balancer"
  ],
  "correct": [
   0
  ],
  "explanation": "Load balancers regularly check the state of the servers. An analyst must know this to avoid false alarms.",
  "image": null,
  "set": 2
 },
 {
  "id": "m58",
  "module": 20,
  "type": "single",
  "question": "A router sends to the syslog server only messages of severity 3 and more serious. Which levels will the server receive?",
  "options": [
   "0, 1, 2 and 3",
   "3, 4, 5, 6 and 7",
   "Only level 3",
   "4, 5, 6 and 7"
  ],
  "correct": [
   0
  ],
  "explanation": "In syslog a smaller number means a more serious event: 0 is Emergency, 7 is Debugging.",
  "image": null,
  "set": 2
 },
 {
  "id": "m59",
  "module": 20,
  "type": "single",
  "question": "In which Windows Event Viewer log should you look for the failure of a driver or a system service?",
  "options": [
   "System",
   "Security",
   "Setup",
   "Application"
  ],
  "correct": [
   0
  ],
  "explanation": "The System log contains events from drivers and system services. Logons and access to objects are in the Security log.",
  "image": null,
  "set": 2
 },
 {
  "id": "m60",
  "module": 20,
  "type": "single",
  "question": "A web server log shows 500 requests in one minute from one IP address. Almost all of them received the code 404. What does this suggest?",
  "options": [
   "Someone is searching for hidden pages and folders.",
   "Users are buying products during a sale.",
   "The server is updating its operating system.",
   "The administrator is changing the certificate."
  ],
  "correct": [
   0
  ],
  "explanation": "Code 404 means that the page was not found. Many such requests in a row look like automated directory scanning.",
  "image": null,
  "set": 2
 },
 {
  "id": "m61",
  "module": 21,
  "type": "single",
  "question": "An IDS produced 200 alerts. The investigation confirmed 20 real attacks. What part of the alerts were false positives?",
  "options": [
   "90%",
   "10%",
   "20%",
   "80%"
  ],
  "correct": [
   0
  ],
  "explanation": "200 - 20 = 180 false alerts, and 180 / 200 = 90%. Such a sensor needs tuning.",
  "image": null,
  "set": 2
 },
 {
  "id": "m62",
  "module": 21,
  "type": "single",
  "question": "A Tier 1 analyst confirms that an alert is a true positive and cannot resolve it. What is the next step?",
  "options": [
   "Escalate the incident to Tier 2",
   "Close the alert as a false positive",
   "Delete the rule that created the alert",
   "Wait until the alert appears again"
  ],
  "correct": [
   0
  ],
  "explanation": "Tier 1 checks the alerts. Tier 2 performs a deeper investigation of confirmed incidents.",
  "image": null,
  "set": 2
 },
 {
  "id": "m63",
  "module": 21,
  "type": "single",
  "question": "Why does an analyst move from a Sguil alert to Wireshark?",
  "options": [
   "To examine the full packets behind the alert",
   "To write a new security policy",
   "To block the user account in the domain",
   "To calculate the CVSS score of the host"
  ],
  "correct": [
   0
  ],
  "explanation": "The alert shows only a short summary. The packet capture shows what really happened.",
  "image": null,
  "set": 2
 },
 {
  "id": "m64",
  "module": 22,
  "type": "single",
  "question": "A client asks an online shop in the EU to delete all personal data about him. Which GDPR right does he use?",
  "options": [
   "The right to erasure",
   "The right to data portability",
   "The right to rectification",
   "The right to be informed"
  ],
  "correct": [
   0
  ],
  "explanation": "The right to erasure is also called the right to be forgotten. It has exceptions, for example legal obligations to keep data.",
  "image": null,
  "set": 2
 },
 {
  "id": "m65",
  "module": 22,
  "type": "single",
  "question": "Which United States law sets information security requirements for federal agencies and their contractors?",
  "options": [
   "FISMA",
   "HIPAA",
   "GLBA",
   "COPPA"
  ],
  "correct": [
   0
  ],
  "explanation": "HIPAA is about health data, GLBA about financial institutions, and COPPA about the data of children.",
  "image": null,
  "set": 2
 },
 {
  "id": "m66",
  "module": 22,
  "type": "single",
  "question": "A manager could prevent a loss by reading an employee's private mail, but refuses, because every person has a right to privacy. Which ethical approach is this?",
  "options": [
   "The rights approach",
   "The utilitarian approach",
   "The common good approach",
   "The profit approach"
  ],
  "correct": [
   0
  ],
  "explanation": "The rights approach respects the rights of each person, even if breaking them would bring a benefit.",
  "image": null,
  "set": 2
 },
 {
  "id": "m67",
  "module": 23,
  "type": "single",
  "question": "A ping to the default gateway works, but a ping to a remote server fails. Which command shows where the path breaks?",
  "options": [
   "traceroute",
   "ipconfig",
   "netstat",
   "arp"
  ],
  "correct": [
   0
  ],
  "explanation": "traceroute (tracert in Windows) shows each router on the way, so the last answering hop is visible.",
  "image": null,
  "set": 2
 },
 {
  "id": "m68",
  "module": 23,
  "type": "single",
  "question": "Which command lists open ports and active connections on your own computer?",
  "options": [
   "netstat",
   "nslookup",
   "tracert",
   "ping"
  ],
  "correct": [
   0
  ],
  "explanation": "netstat helps to find an unknown process that listens on a port or talks to a strange address.",
  "image": null,
  "set": 2
 },
 {
  "id": "m69",
  "module": 23,
  "type": "single",
  "question": "The goals and rules of a penetration test have been agreed. What does the team do next?",
  "options": [
   "Collects information about the target",
   "Writes the final report for the client",
   "Installs a permanent backdoor",
   "Fixes the vulnerabilities it expects"
  ],
  "correct": [
   0
  ],
  "explanation": "The phases are planning, discovery, attack, and reporting.",
  "image": null,
  "set": 2
 },
 {
  "id": "m70",
  "module": 24,
  "type": "single",
  "question": "What is the purpose of the Automated Indicator Sharing (AIS) service?",
  "options": [
   "To exchange threat indicators quickly between government and companies",
   "To install antivirus programs on the computers of all citizens",
   "To store backups of private companies in one national center",
   "To publish the names of employees who opened phishing emails"
  ],
  "correct": [
   0
  ],
  "explanation": "AIS was created by the US government so that indicators are shared at machine speed.",
  "image": null,
  "set": 2
 },
 {
  "id": "m71",
  "module": 24,
  "type": "single",
  "question": "What is Cisco Talos?",
  "options": [
   "A threat intelligence team that studies malware and attacks",
   "A command that shows zone pairs on a router",
   "A standard for the exchange of digital certificates",
   "A tool that restores deleted files from a disk"
  ],
  "correct": [
   0
  ],
  "explanation": "Talos collects information about threats and provides protection rules for Cisco products and Snort.",
  "image": null,
  "set": 2
 },
 {
  "id": "m72",
  "module": 24,
  "type": "single",
  "question": "A defender blocks the hash of a malicious file. Why does this give only short protection?",
  "options": [
   "The attacker can change the file slightly and get a new hash.",
   "The hash of a file changes by itself every day.",
   "A hash can be blocked only on one computer.",
   "Security tools cannot compare the hashes of files."
  ],
  "correct": [
   0
  ],
  "explanation": "Hashes and IP addresses are easy to change. The tactics and techniques of the attacker change much more slowly.",
  "image": null,
  "set": 2
 },
 {
  "id": "m73",
  "module": 25,
  "type": "single",
  "question": "Which element of a network profile describes the time between the start of a data flow and its end?",
  "options": [
   "Session duration",
   "Total throughput",
   "Ports used",
   "Critical asset address space"
  ],
  "correct": [
   0
  ],
  "explanation": "Throughput is the amount of data. Session duration is how long the flow lasts.",
  "image": null,
  "set": 2
 },
 {
  "id": "m74",
  "module": 25,
  "type": "single",
  "question": "Vulnerability A has a score of 9.8 on an isolated test PC. Vulnerability B has a score of 7.5 on a public web server and is already used by attackers. What should be fixed first?",
  "options": [
   "B, because its real risk is higher",
   "A, because its score is higher",
   "Both must wait for the next audit",
   "Neither, because both are below 10"
  ],
  "correct": [
   0
  ],
  "explanation": "The score is only one factor. The value of the asset, its exposure, and active exploitation also matter.",
  "image": null,
  "set": 2
 },
 {
  "id": "m75",
  "module": 26,
  "type": "single",
  "question": "An asset costs $80,000, the exposure factor is 25%, and the incident happens three times a year. What is the ALE?",
  "options": [
   "$60,000",
   "$20,000",
   "$240,000",
   "$6,667"
  ],
  "correct": [
   0
  ],
  "explanation": "SLE = 80,000 x 0.25 = 20,000. ALE = 20,000 x 3 = 60,000.",
  "image": null,
  "set": 2
 },
 {
  "id": "m76",
  "module": 26,
  "type": "single",
  "question": "A company decides to close a risky online service completely. Which risk response is this?",
  "options": [
   "Avoidance",
   "Transfer",
   "Acceptance",
   "Mitigation"
  ],
  "correct": [
   0
  ],
  "explanation": "Avoidance removes the activity that creates the risk. Mitigation would only reduce it.",
  "image": null,
  "set": 2
 },
 {
  "id": "m77",
  "module": 26,
  "type": "single",
  "question": "All employees pass a yearly training about phishing. What kind of control is this?",
  "options": [
   "Administrative and preventive",
   "Technical and detective",
   "Physical and deterrent",
   "Technical and corrective"
  ],
  "correct": [
   0
  ],
  "explanation": "Training is organized by management, and its goal is to prevent an incident.",
  "image": null,
  "set": 2
 },
 {
  "id": "m78",
  "module": 27,
  "type": "single",
  "question": "Why does a forensic specialist connect a suspect disk through a write blocker?",
  "options": [
   "To copy the data without changing the original",
   "To make the copying process much faster",
   "To encrypt the evidence for the court",
   "To delete malware before the analysis"
  ],
  "correct": [
   0
  ],
  "explanation": "If the original is changed, the evidence can be rejected in court.",
  "image": null,
  "set": 2
 },
 {
  "id": "m79",
  "module": 27,
  "type": "single",
  "question": "An attacker combines an exploit with a backdoor in one PDF file but has not sent it yet. Which Cyber Kill Chain phase is this?",
  "options": [
   "Weaponization",
   "Delivery",
   "Exploitation",
   "Installation"
  ],
  "correct": [
   0
  ],
  "explanation": "Delivery starts when the file is sent to the victim.",
  "image": null,
  "set": 2
 },
 {
  "id": "m80",
  "module": 27,
  "type": "single",
  "question": "A bank must continue its work within minutes after a disaster. Which recovery site is suitable?",
  "options": [
   "Hot site",
   "Cold site",
   "Warm site",
   "Offline archive"
  ],
  "correct": [
   0
  ],
  "explanation": "A hot site has working equipment and current data. A cold site offers only space and basic utilities.",
  "image": null,
  "set": 2
 },
 {
  "id": "m81",
  "module": 14,
  "type": "single",
  "question": "A standard ACL must block network 192.168.1.0/24 only from server A. It was placed inbound on the interface closest to this network. What is the result?",
  "options": [
   "The network loses access to all other destinations too.",
   "The network loses access to server A only.",
   "Server A loses access to the internet only.",
   "Nothing changes, because standard ACLs work only outbound."
  ],
  "correct": [
   0
  ],
  "explanation": "A standard ACL checks only the source, so near the source it blocks too much. Place it close to the destination.",
  "image": null,
  "set": 3
 },
 {
  "id": "m82",
  "module": 14,
  "type": "single",
  "question": "Which addresses match the entry 10.0.0.4 0.0.0.3?",
  "options": [
   "10.0.0.4 to 10.0.0.7",
   "10.0.0.1 to 10.0.0.4",
   "10.0.0.0 to 10.0.0.3",
   "10.0.0.4 to 10.0.0.255"
  ],
  "correct": [
   0
  ],
  "explanation": "The mask 0.0.0.3 ignores the last two bits, so four addresses match: 4, 5, 6 and 7.",
  "image": null,
  "set": 3
 },
 {
  "id": "m83",
  "module": 14,
  "type": "single",
  "question": "What does the command access-class 10 in do under the vty lines?",
  "options": [
   "Limits which hosts can connect to the router remotely",
   "Limits which websites the users can open",
   "Encrypts all remote sessions with SSH",
   "Applies the ACL to all physical interfaces"
  ],
  "correct": [
   0
  ],
  "explanation": "access-class filters Telnet and SSH connections to the device. For interfaces, ip access-group is used.",
  "image": null,
  "set": 3
 },
 {
  "id": "m84",
  "module": 15,
  "type": "single",
  "question": "Why should a firewall also filter traffic that leaves the network?",
  "options": [
   "To stop infected hosts from contacting attacker servers",
   "To make web pages open faster for all users",
   "To give internal hosts public IP addresses",
   "To replace antivirus software on all endpoints"
  ],
  "correct": [
   0
  ],
  "explanation": "Outbound filtering can break command-and-control connections and data theft.",
  "image": null,
  "set": 3
 },
 {
  "id": "m85",
  "module": 15,
  "type": "single",
  "question": "Which server should be placed in the DMZ?",
  "options": [
   "A public web server",
   "A payroll database",
   "A domain controller",
   "A backup server"
  ],
  "correct": [
   0
  ],
  "explanation": "The DMZ is for services that must be reached from the internet. Internal systems stay in the inside network.",
  "image": null,
  "set": 3
 },
 {
  "id": "m86",
  "module": 15,
  "type": "single",
  "question": "An attacker sends SQL injection through the allowed port 80. The stateless packet filter lets it pass. Why?",
  "options": [
   "It checks packet headers, not the content of the request.",
   "It checks only packets that arrive over HTTPS.",
   "It allows any packet that is larger than 1 KB.",
   "It needs a user password to read the port number."
  ],
  "correct": [
   0
  ],
  "explanation": "The addresses and the port are allowed, so the filter sees nothing wrong. A WAF or an NGFW is needed.",
  "image": null,
  "set": 3
 },
 {
  "id": "m87",
  "module": 16,
  "type": "single",
  "question": "SSH access to the router itself must be limited with a ZPF. Which zone must be used in the zone pair?",
  "options": [
   "The self zone",
   "The DMZ zone",
   "The default VLAN",
   "The outside zone only"
  ],
  "correct": [
   0
  ],
  "explanation": "The self zone represents the router. Without a policy, traffic to and from the self zone is allowed.",
  "image": null,
  "set": 3
 },
 {
  "id": "m88",
  "module": 16,
  "type": "single",
  "question": "What is an advantage of ZPF over the Classic Firewall?",
  "options": [
   "One policy can cover groups of interfaces without relying on ACLs.",
   "It works only with one interface, so the setup is shorter.",
   "It allows all traffic between zones until it is denied.",
   "It does not need class maps or policy maps at all."
  ],
  "correct": [
   0
  ],
  "explanation": "Policies are applied to zone pairs, so they are easier to read and to extend with new interfaces.",
  "image": null,
  "set": 3
 },
 {
  "id": "m89",
  "module": 17,
  "type": "single",
  "question": "An old snapshot of a virtual machine was restored after a failure. What security risk appears?",
  "options": [
   "The machine may miss the latest patches.",
   "The machine becomes a hypervisor.",
   "The machine loses its virtual disk.",
   "The machine can no longer use a firewall."
  ],
  "correct": [
   0
  ],
  "explanation": "A snapshot returns the system to the past, together with old vulnerabilities and old settings.",
  "image": null,
  "set": 3
 },
 {
  "id": "m90",
  "module": 17,
  "type": "single",
  "question": "A team builds an application from a container image found in an unknown public repository. What should be done first?",
  "options": [
   "Scan the image and use trusted sources",
   "Give the container administrator rights",
   "Turn off logging to save resources",
   "Open all ports to test the application"
  ],
  "correct": [
   0
  ],
  "explanation": "A foreign image can contain malware or old libraries with vulnerabilities.",
  "image": null,
  "set": 3
 },
 {
  "id": "m91",
  "module": 17,
  "type": "single",
  "question": "During a sale, the cloud automatically adds servers and removes them afterwards. Which cloud characteristic is this?",
  "options": [
   "Rapid elasticity",
   "Measured service",
   "Resource pooling",
   "Broad network access"
  ],
  "correct": [
   0
  ],
  "explanation": "Elasticity means that resources grow and shrink with demand. Measured service is about counting the usage.",
  "image": null,
  "set": 3
 },
 {
  "id": "m92",
  "module": 18,
  "type": "single",
  "question": "How is a large file usually sent securely to Bob using both types of encryption?",
  "options": [
   "The file is encrypted with a session key, and this key with Bob's public key.",
   "The file is encrypted with Bob's private key, and the key is sent openly.",
   "The file is hashed, and Bob restores it from the hash value.",
   "The file is encrypted with Bob's public key, and then sent twice."
  ],
  "correct": [
   0
  ],
  "explanation": "Symmetric encryption is fast for data, and asymmetric encryption protects the short session key.",
  "image": null,
  "set": 3
 },
 {
  "id": "m93",
  "module": 18,
  "type": "single",
  "question": "The private key of a web server was stolen. What must be done with its certificate?",
  "options": [
   "It must be revoked and replaced.",
   "It must be published again unchanged.",
   "It must be encrypted with a hash.",
   "It can be used until it expires."
  ],
  "correct": [
   0
  ],
  "explanation": "A thief with the private key can pretend to be the server. Revocation tells clients not to trust the certificate.",
  "image": null,
  "set": 3
 },
 {
  "id": "m94",
  "module": 18,
  "type": "single",
  "question": "A symmetric key becomes one bit longer. How does the number of possible keys change?",
  "options": [
   "It doubles.",
   "It increases by one.",
   "It increases by 10%.",
   "It stays the same."
  ],
  "correct": [
   0
  ],
  "explanation": "Each bit has two values. For this reason longer keys are much harder to break by brute force.",
  "image": null,
  "set": 3
 },
 {
  "id": "m95",
  "module": 18,
  "type": "single",
  "question": "Two different files produce the same hash value. What is this called?",
  "options": [
   "A collision",
   "A salt",
   "A cipher block",
   "A rainbow table"
  ],
  "correct": [
   0
  ],
  "explanation": "A strong hash function makes it practically impossible to find a collision.",
  "image": null,
  "set": 3
 },
 {
  "id": "m96",
  "module": 19,
  "type": "single",
  "question": "Which port and transport protocol does NTP use?",
  "options": [
   "UDP 123",
   "TCP 123",
   "UDP 161",
   "TCP 514"
  ],
  "correct": [
   0
  ],
  "explanation": "NTP uses UDP 123. UDP 161 belongs to SNMP.",
  "image": null,
  "set": 3
 },
 {
  "id": "m97",
  "module": 19,
  "type": "single",
  "question": "One workstation sends DNS queries directly to an unknown external server instead of the company DNS server. What should be done?",
  "options": [
   "Investigate the host and block direct external DNS",
   "Ignore it, because DNS traffic is always safe",
   "Give the host a new static IP address",
   "Turn off DNS for the whole company"
  ],
  "correct": [
   0
  ],
  "explanation": "It can be a tunnel or changed settings. Normally only the internal DNS server should send queries outside.",
  "image": null,
  "set": 3
 },
 {
  "id": "m98",
  "module": 20,
  "type": "single",
  "question": "A record contains the addresses, the ports, the protocol, the start time and the duration of a conversation, but not its content. Which data type is this?",
  "options": [
   "Session data",
   "Full packet capture",
   "Alert data",
   "Extracted content"
  ],
  "correct": [
   0
  ],
  "explanation": "Session data describes who talked to whom and for how long. NetFlow and Zeek create such records.",
  "image": null,
  "set": 3
 },
 {
  "id": "m99",
  "module": 20,
  "type": "single",
  "question": "A router prints the message %SYS-5-CONFIG_I. What does the number 5 mean?",
  "options": [
   "The severity level is Notification.",
   "The message was repeated five times.",
   "The facility code of the router is five.",
   "Five users changed the configuration."
  ],
  "correct": [
   0
  ],
  "explanation": "The format is facility-severity-mnemonic. Level 5 is Notification, a normal but significant event.",
  "image": null,
  "set": 3
 },
 {
  "id": "m100",
  "module": 20,
  "type": "single",
  "question": "A link carries 100 Mbps on average. How much storage does one hour of full packet capture need?",
  "options": [
   "About 45 GB",
   "About 360 GB",
   "About 4.5 GB",
   "About 6 GB"
  ],
  "correct": [
   0
  ],
  "explanation": "100 Mbps = 12.5 MB per second. 12.5 x 3600 = 45,000 MB, or about 45 GB.",
  "image": null,
  "set": 3
 },
 {
  "id": "m101",
  "module": 21,
  "type": "single",
  "question": "An administrator writes his own Snort rule. Which SID should be chosen?",
  "options": [
   "1000001",
   "100",
   "5000",
   "22"
  ],
  "correct": [
   0
  ],
  "explanation": "Numbers from 1,000,000 are reserved for local rules. Smaller numbers belong to official rules.",
  "image": null,
  "set": 3
 },
 {
  "id": "m102",
  "module": 21,
  "type": "single",
  "question": "To reduce noise, an analyst makes a signature too narrow. Which risk grows?",
  "options": [
   "False negatives",
   "False positives",
   "True positives",
   "Duplicate alerts"
  ],
  "correct": [
   0
  ],
  "explanation": "A narrow rule can miss real attacks. A rule that is too broad creates false positives.",
  "image": null,
  "set": 3
 },
 {
  "id": "m103",
  "module": 21,
  "type": "single",
  "question": "What is Kibana used for in Security Onion?",
  "options": [
   "To search and visualize log data",
   "To encrypt the traffic between sensors",
   "To install patches on the endpoints",
   "To issue certificates to the users"
  ],
  "correct": [
   0
  ],
  "explanation": "Kibana is the web interface of the Elastic Stack, with searches, charts and dashboards.",
  "image": null,
  "set": 3
 },
 {
  "id": "m104",
  "module": 22,
  "type": "single",
  "question": "Which United States law was adopted to protect investors from false financial reports of public companies?",
  "options": [
   "SOX",
   "HIPAA",
   "FERPA",
   "COPPA"
  ],
  "correct": [
   0
  ],
  "explanation": "The Sarbanes-Oxley Act requires control over financial reporting. FERPA protects student records.",
  "image": null,
  "set": 3
 },
 {
  "id": "m105",
  "module": 22,
  "type": "single",
  "question": "A document gives recommendations on creating passwords, but following them is not mandatory. What is it?",
  "options": [
   "A guideline",
   "A policy",
   "A standard",
   "A regulation"
  ],
  "correct": [
   0
  ],
  "explanation": "Policies and standards are mandatory. Guidelines only advise.",
  "image": null,
  "set": 3
 },
 {
  "id": "m106",
  "module": 22,
  "type": "single",
  "question": "A website collects the names and addresses of children under 13 in the United States. Which law applies first of all?",
  "options": [
   "COPPA",
   "GLBA",
   "SOX",
   "PCI DSS"
  ],
  "correct": [
   0
  ],
  "explanation": "COPPA requires the consent of parents. PCI DSS is an industry standard for card data, not a law.",
  "image": null,
  "set": 3
 },
 {
  "id": "m107",
  "module": 23,
  "type": "single",
  "question": "You need to capture traffic on a Linux server that has no graphical interface. Which tool is suitable?",
  "options": [
   "tcpdump",
   "nslookup",
   "Tripwire",
   "Nessus"
  ],
  "correct": [
   0
  ],
  "explanation": "tcpdump works in the command line. The saved file can later be opened in Wireshark.",
  "image": null,
  "set": 3
 },
 {
  "id": "m108",
  "module": 23,
  "type": "single",
  "question": "During a penetration test, a tester finds a vulnerable server that is not in the agreed scope. What should the tester do?",
  "options": [
   "Leave it untouched and inform the client",
   "Exploit it, because it is vulnerable",
   "Fix it silently without a report",
   "Scan it at night to avoid attention"
  ],
  "correct": [
   0
  ],
  "explanation": "Work outside the scope has no permission, so it can be illegal even with good intentions.",
  "image": null,
  "set": 3
 },
 {
  "id": "m109",
  "module": 23,
  "type": "single",
  "question": "A company wants to find weak passwords of its employees. Which tool can be used with permission?",
  "options": [
   "John the Ripper",
   "Wireshark",
   "NetFlow",
   "Tripwire"
  ],
  "correct": [
   0
  ],
  "explanation": "It compares password hashes with hashes of likely passwords. Weak passwords are found quickly.",
  "image": null,
  "set": 3
 },
 {
  "id": "m110",
  "module": 24,
  "type": "single",
  "question": "What is the difference between a tactic and a technique in MITRE ATT&CK?",
  "options": [
   "A tactic is the goal, and a technique is the way to reach it.",
   "A tactic is a tool, and a technique is its version number.",
   "A tactic is used by defenders, and a technique by attackers.",
   "A tactic is an IP address, and a technique is a domain name."
  ],
  "correct": [
   0
  ],
  "explanation": "For example, credential access is a tactic, and brute force is one of its techniques.",
  "image": null,
  "set": 3
 },
 {
  "id": "m111",
  "module": 24,
  "type": "single",
  "question": "What is the main task of a threat intelligence platform (TIP)?",
  "options": [
   "To collect threat data from many sources in one place",
   "To give employees access to the internet",
   "To store the passwords of all administrators",
   "To replace the operating system on infected hosts"
  ],
  "correct": [
   0
  ],
  "explanation": "A TIP combines feeds, brings them to one format, and helps to use them in security tools.",
  "image": null,
  "set": 3
 },
 {
  "id": "m112",
  "module": 24,
  "type": "single",
  "question": "Banks share information about new attacks through a common center for their industry. What is such a center called?",
  "options": [
   "ISAC",
   "CVSS",
   "SLA",
   "DHCP"
  ],
  "correct": [
   0
  ],
  "explanation": "ISAC stands for Information Sharing and Analysis Center. Each center serves one sector, such as finance or energy.",
  "image": null,
  "set": 3
 },
 {
  "id": "m113",
  "module": 25,
  "type": "single",
  "question": "In a CVSS v3.1 vector, the Scope metric has the value Changed. What does this mean?",
  "options": [
   "The attack can affect resources beyond the vulnerable component.",
   "The score was changed by the vendor after publication.",
   "The vulnerability moved to another CVE number.",
   "The attacker must change the password first."
  ],
  "correct": [
   0
  ],
  "explanation": "An example is a flaw in a virtual machine that lets the attacker influence the host.",
  "image": null,
  "set": 3
 },
 {
  "id": "m114",
  "module": 25,
  "type": "single",
  "question": "Why does device security management begin with an inventory of all assets?",
  "options": [
   "An unknown device cannot be patched or protected.",
   "An inventory removes all vulnerabilities at once.",
   "An inventory replaces the need for monitoring.",
   "Only listed devices can be attacked by hackers."
  ],
  "correct": [
   0
  ],
  "explanation": "Forgotten devices often stay without updates and become an entry point.",
  "image": null,
  "set": 3
 },
 {
  "id": "m115",
  "module": 26,
  "type": "single",
  "question": "Before a control the ALE was $90,000. After it, the ALE is $20,000. The control costs $30,000 a year. What is its yearly value to the company?",
  "options": [
   "$40,000",
   "$70,000",
   "$60,000",
   "$100,000"
  ],
  "correct": [
   0
  ],
  "explanation": "Value = ALE before - ALE after - cost = 90,000 - 20,000 - 30,000 = 40,000.",
  "image": null,
  "set": 3
 },
 {
  "id": "m116",
  "module": 26,
  "type": "single",
  "question": "A server has not been updated for a year. In risk terms, what is the missing update?",
  "options": [
   "A vulnerability",
   "A threat",
   "An asset",
   "An impact"
  ],
  "correct": [
   0
  ],
  "explanation": "A threat uses a vulnerability to harm an asset. The missing update is the weakness itself.",
  "image": null,
  "set": 3
 },
 {
  "id": "m117",
  "module": 26,
  "type": "single",
  "question": "Antivirus software finds an infected file and removes it. Which control function is the removal?",
  "options": [
   "Corrective",
   "Deterrent",
   "Preventive",
   "Compensating"
  ],
  "correct": [
   0
  ],
  "explanation": "Finding the file is detective, and removing the damage is corrective.",
  "image": null,
  "set": 3
 },
 {
  "id": "m118",
  "module": 27,
  "type": "single",
  "question": "Ransomware is running on a workstation. What should the response team do first to limit the damage and keep evidence?",
  "options": [
   "Disconnect it from the network but leave it powered on",
   "Turn it off and reinstall the operating system",
   "Continue working and wait for the end of the day",
   "Delete the encrypted files and empty the recycle bin"
  ],
  "correct": [
   0
  ],
  "explanation": "Isolation stops the spread. Switching off the power would destroy the evidence in RAM.",
  "image": null,
  "set": 3
 },
 {
  "id": "m119",
  "module": 27,
  "type": "single",
  "question": "The hash of a disk image is equal to the hash of the original disk. What does this prove?",
  "options": [
   "The copy is identical to the original.",
   "The disk does not contain any malware.",
   "The suspect is guilty of the crime.",
   "The data on the disk is encrypted."
  ],
  "correct": [
   0
  ],
  "explanation": "Equal hashes show that nothing changed during the copying or later.",
  "image": null,
  "set": 3
 },
 {
  "id": "m120",
  "module": 27,
  "type": "single",
  "question": "During a year, a server failed 4 times and was unavailable for 8 hours in total. What is the MTTR?",
  "options": [
   "2 hours",
   "4 hours",
   "8 hours",
   "32 hours"
  ],
  "correct": [
   0
  ],
  "explanation": "MTTR is the average repair time: 8 hours / 4 failures = 2 hours.",
  "image": null,
  "set": 3
 }
];
