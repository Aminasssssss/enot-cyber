/* прошлые экзамены */
window.ENOTP={
 "names": {
  "1": "Финал, часть 1",
  "2": "Финал, часть 2",
  "3": "Midterm, часть 1",
  "4": "Midterm, часть 2",
  "5": "Midterm, часть 3",
  "6": "Основы, часть 1",
  "7": "Основы, часть 2",
  "8": "Основы, часть 3",
  "9": "Основы, часть 4",
  "10": "Основы, часть 5"
 },
 "questions": [
  {
   "id": "p233",
   "module": 1,
   "type": "single",
   "question": "Which of the following best describes the mechanism of Cross-Site Scripting (XSS)?",
   "options": [
    "Injection and execution of malicious JavaScript code in the victim’s browser",
    "Using SQL injection to inject scripts",
    "A phishing attack delivered via email",
    "Interception and modification of traffic between client and server"
   ],
   "correct": [
    0
   ],
   "explanation": "In XSS, a malicious script runs in the browser of the victim.",
   "image": null,
   "set": 1
  },
  {
   "id": "p235",
   "module": 13,
   "type": "single",
   "question": "During access control testing, which procedure is mandatory?",
   "options": [
    "Generating tokens for every session",
    "Performing privilege checks on every request",
    "Encrypting the password database",
    "Automatically extending inactive sessions"
   ],
   "correct": [
    1
   ],
   "explanation": "Privileges must be checked on every request, not only at login.",
   "image": null,
   "set": 1
  },
  {
   "id": "p237",
   "module": 26,
   "type": "single",
   "question": "Which type of cybersecurity control is primarily designed to detect occurrences of security incidents?",
   "options": [
    "Preventive controls",
    "Detective controls",
    "Corrective controls",
    "Directive controls"
   ],
   "correct": [
    1
   ],
   "explanation": "Detective controls discover incidents. Preventive controls stop them.",
   "image": null,
   "set": 1
  },
  {
   "id": "p239",
   "module": 18,
   "type": "single",
   "question": "PGP as an end-to-end encryption method uses:",
   "options": [
    "Only symmetric encryption",
    "Only asymmetric encryption",
    "A combination of symmetric and asymmetric encryption",
    "Hash functions without keys"
   ],
   "correct": [
    2
   ],
   "explanation": "PGP encrypts the message with a symmetric key and protects that key with asymmetric encryption.",
   "image": null,
   "set": 1
  },
  {
   "id": "p241",
   "module": 14,
   "type": "single",
   "question": "When using a named standard ACL, which of the following ACE formats is not supported?",
   "options": [
    "permit host 192.168.1.1",
    "deny 192.168.1.0 0.0.0.255",
    "permit any remark \"Allow all\"",
    "permit tcp any any eq 80"
   ],
   "correct": [
    3
   ],
   "explanation": "A standard ACL checks only the source, so protocol and port cannot be used.",
   "image": null,
   "set": 1
  },
  {
   "id": "p243",
   "module": 15,
   "type": "single",
   "question": "An application gateway firewall differs from a packet-filtering firewall because it:",
   "options": [
    "Operates only at Layer 2",
    "Is always host-based",
    "Proxies entire application sessions and inspects content at Layer 7",
    "Does not enforce access control policies"
   ],
   "correct": [
    2
   ],
   "explanation": "An application gateway works as a proxy and inspects Layer 7 content.",
   "image": null,
   "set": 1
  },
  {
   "id": "p245",
   "module": 16,
   "type": "single",
   "question": "Which of the following is not a benefit of a Zone-based Policy Firewall (ZPF)?",
   "options": [
    "It is not dependent on ACLs",
    "The router’s security posture is to block unless explicitly allowed",
    "Interfaces can be grouped into zones",
    "It requires IP inspection on every interface"
   ],
   "correct": [
    3
   ],
   "explanation": "A ZPF does not require inspection on every interface. The other options are benefits.",
   "image": null,
   "set": 1
  },
  {
   "id": "p247",
   "module": 17,
   "type": "single",
   "question": "Which of the following is not a cloud deployment model?",
   "options": [
    "Private cloud",
    "Hybrid cloud",
    "Community cloud",
    "Distributed cloud"
   ],
   "correct": [
    3
   ],
   "explanation": "The deployment models are private, public, hybrid, and community.",
   "image": null,
   "set": 1
  },
  {
   "id": "p249",
   "module": 18,
   "type": "single",
   "question": "Which of the following best describes a hierarchical PKI topology?",
   "options": [
    "All digital certificates are issued directly by a single root CA without intermediaries",
    "Independent CAs cross-certify with one another without any central authority",
    "Certificate issuance is completely decentralized with no chain of trust",
    "A root CA issues certificates to subordinate CAs, which then issue certificates to end users, forming a chain of trust"
   ],
   "correct": [
    3
   ],
   "explanation": "A root CA signs subordinate CAs, which issue certificates to users.",
   "image": null,
   "set": 1
  },
  {
   "id": "p251",
   "module": 14,
   "type": "single",
   "question": "What is the primary function of Access Control Lists (ACLs) in network security?",
   "options": [
    "Encrypt data traffic",
    "Filter traffic based on IP addresses, protocols, and port numbers",
    "Provide endpoint antivirus protection",
    "Manage VPN connections"
   ],
   "correct": [
    1
   ],
   "explanation": "ACLs permit or deny traffic by addresses, protocols, and ports.",
   "image": null,
   "set": 1
  },
  {
   "id": "p253",
   "module": 19,
   "type": "single",
   "question": "Which protocol is used to synchronize the clocks of network devices ensuring timestamps in logs across multiple sources are accurate?",
   "options": [
    "DNS",
    "NTP",
    "HTTP",
    "SNMP"
   ],
   "correct": [
    1
   ],
   "explanation": "NTP synchronizes clocks and uses UDP port 123.",
   "image": null,
   "set": 1
  },
  {
   "id": "p255",
   "module": 21,
   "type": "single",
   "question": "Which host-based intrusion detection system (HIDS) integrated within Security Onion is slated for replacement by Wazuh?",
   "options": [
    "Snort",
    "Zeek",
    "OSSEC",
    "CapME"
   ],
   "correct": [
    2
   ],
   "explanation": "Wazuh replaces OSSEC in Security Onion.",
   "image": null,
   "set": 1
  },
  {
   "id": "p257",
   "module": 22,
   "type": "single",
   "question": "In data governance terminology, who is responsible for implementing the data classification and security controls as established by the data owner?",
   "options": [
    "Data Steward",
    "Data Custodian",
    "Data Processor",
    "Data Protection Officer"
   ],
   "correct": [
    1
   ],
   "explanation": "The data custodian implements the controls that the data owner defines.",
   "image": null,
   "set": 1
  },
  {
   "id": "p259",
   "module": 23,
   "type": "single",
   "question": "In penetration testing methodologies, which type of testing is characterized by the tester having no prior knowledge about the target system?",
   "options": [
    "Black box testing",
    "Gray box testing",
    "White box testing",
    "Red team testing"
   ],
   "correct": [
    0
   ],
   "explanation": "In black-box testing, the tester knows nothing about the target.",
   "image": null,
   "set": 1
  },
  {
   "id": "p261",
   "module": 24,
   "type": "single",
   "question": "What is the primary purpose of the Automated Indicator Sharing (AIS) service offered by DHS?",
   "options": [
    "To maintain a centralized CVE database",
    "To automate vulnerability scanning across federal networks",
    "To integrate threat intelligence into SIEM systems exclusively",
    "To enable real-time exchange of threat indicators between government and the private sector"
   ],
   "correct": [
    3
   ],
   "explanation": "AIS shares threat indicators in real time.",
   "image": null,
   "set": 1
  },
  {
   "id": "p263",
   "module": 25,
   "type": "single",
   "question": "What is the main goal of asset management in an enterprise network?",
   "options": [
    "Push software patches remotely",
    "Track and document the state of hardware and software",
    "Monitor server CPU usage",
    "Run firewall rule assessments"
   ],
   "correct": [
    1
   ],
   "explanation": "Asset management tracks hardware and software and their configuration.",
   "image": null,
   "set": 1
  },
  {
   "id": "p265",
   "module": 26,
   "type": "single",
   "question": "Which method of risk analysis uses numerical values and calculations to assess threats?",
   "options": [
    "Qualitative",
    "Quantitative",
    "Passive",
    "Subjective"
   ],
   "correct": [
    1
   ],
   "explanation": "Quantitative analysis uses numbers. Qualitative analysis uses opinions.",
   "image": null,
   "set": 1
  },
  {
   "id": "p267",
   "module": 27,
   "type": "single",
   "question": "According to RFC 3227, which data should be collected first during a digital investigation due to its volatility?",
   "options": [
    "Fixed disk contents",
    "RAM contents",
    "Archived backups",
    "Remote logging"
   ],
   "correct": [
    1
   ],
   "explanation": "RAM is the most volatile item in this list.",
   "image": null,
   "set": 1
  },
  {
   "id": "p269",
   "module": 19,
   "type": "single",
   "question": "Which protocol is most commonly abused for data exfiltration by embedding encoded information in unusually long or random-appearing subdomains?",
   "options": [
    "HTTPS",
    "IMAP",
    "DNS",
    "POP3"
   ],
   "correct": [
    2
   ],
   "explanation": "Stolen data can be hidden in long random subdomains of DNS queries.",
   "image": null,
   "set": 1
  },
  {
   "id": "p271",
   "module": 15,
   "type": "single",
   "question": "A packet-filtering firewall makes its decisions based on which OSI layers?",
   "options": [
    "Layers 1 and 2",
    "Layers 5 and 6",
    "Layers 3 and 4",
    "Layers 6 and 7"
   ],
   "correct": [
    2
   ],
   "explanation": "A packet filter uses addresses and ports, which are Layers 3 and 4.",
   "image": null,
   "set": 1
  },
  {
   "id": "px1",
   "module": 23,
   "type": "single",
   "question": "Credentialed scans offer one primary advantage over non-credentialed scans. What is it?",
   "options": [
    "They provide significantly fewer false positives and false negatives",
    "They do not require any access to the target",
    "They always finish without network traffic",
    "They fix the vulnerabilities that they find"
   ],
   "correct": [
    0
   ],
   "explanation": "A scan with valid credentials sees the system from the inside and is more accurate.",
   "image": null,
   "set": 1
  },
  {
   "id": "px3",
   "module": 13,
   "type": "single",
   "question": "Which scenario corresponds to a horizontal access control violation?",
   "options": [
    "User \"alice\" views the data of user \"bob\" without proper privileges",
    "A normal user opens the administrator panel",
    "An administrator resets a user password",
    "A guest reads a public web page"
   ],
   "correct": [
    0
   ],
   "explanation": "Horizontal means access to data of another user with the same level. Vertical means getting higher rights.",
   "image": null,
   "set": 1
  },
  {
   "id": "px5",
   "module": 25,
   "type": "single",
   "question": "Which element of a server profile defines which TCP/UDP ports are expected to be open?",
   "options": [
    "Listening ports",
    "Service accounts",
    "Software environment",
    "Session duration"
   ],
   "correct": [
    0
   ],
   "explanation": "Listening ports are the daemons and ports that are normally allowed to be open.",
   "image": null,
   "set": 1
  },
  {
   "id": "px7",
   "module": 14,
   "type": "single",
   "question": "When applying an inbound ACL on an interface, at what stage are packets filtered?",
   "options": [
    "Before the routing lookup",
    "After the routing lookup",
    "After the packet leaves the router",
    "Only when the queue is full"
   ],
   "correct": [
    0
   ],
   "explanation": "An inbound ACL filters packets before they are routed. An outbound ACL filters them after routing.",
   "image": null,
   "set": 1
  },
  {
   "id": "px9",
   "module": 15,
   "type": "single",
   "question": "One common property of all firewalls is that they:",
   "options": [
    "Serve as the only transit point between internal and external networks",
    "Encrypt all traffic between networks",
    "Work only at Layer 7",
    "Replace antivirus software on hosts"
   ],
   "correct": [
    0
   ],
   "explanation": "All traffic between the networks must pass through the firewall.",
   "image": null,
   "set": 1
  },
  {
   "id": "px11",
   "module": 16,
   "type": "single",
   "question": "In a ZPF class-map, the keyword match-any means that traffic must:",
   "options": [
    "Meet at least one match condition",
    "Meet every match condition",
    "Meet none of the conditions",
    "Meet exactly two conditions"
   ],
   "correct": [
    0
   ],
   "explanation": "match-any requires one condition, and match-all requires all of them.",
   "image": null,
   "set": 1
  },
  {
   "id": "px13",
   "module": 17,
   "type": "single",
   "question": "Which cloud network security mechanism is not related to software-defined networking (SDN)?",
   "options": [
    "Traditional hardware firewalls at the network perimeter",
    "Security groups",
    "Microsegmentation",
    "Virtual private cloud subnets"
   ],
   "correct": [
    0
   ],
   "explanation": "SDN mechanisms are defined in software. A perimeter hardware firewall is not.",
   "image": null,
   "set": 1
  },
  {
   "id": "px15",
   "module": 1,
   "type": "single",
   "question": "Which of the following is a list of the most critical web application security risks?",
   "options": [
    "OWASP Top 10",
    "PCI DSS",
    "MITRE CVE",
    "NIST SP 800-61"
   ],
   "correct": [
    0
   ],
   "explanation": "OWASP publishes the Top 10 list. NIST SP 800-61 is about incident handling.",
   "image": null,
   "set": 1
  },
  {
   "id": "px17",
   "module": 26,
   "type": "single",
   "question": "Given an asset valued at 200,000 T, a threat likelihood of 0.1, and a vulnerability severity of 0.5, what is the calculated risk?",
   "options": [
    "10,000 T",
    "20,000 T",
    "100,000 T",
    "1,000 T"
   ],
   "correct": [
    0
   ],
   "explanation": "Risk = 200,000 x 0.1 x 0.5 = 10,000.",
   "image": null,
   "set": 1
  },
  {
   "id": "px19",
   "module": 18,
   "type": "single",
   "question": "ROT13 is considered:",
   "options": [
    "A substitution cipher",
    "A stream cipher",
    "A hash function",
    "An asymmetric algorithm"
   ],
   "correct": [
    0
   ],
   "explanation": "ROT13 replaces each letter with the letter 13 positions later.",
   "image": null,
   "set": 1
  },
  {
   "id": "px21",
   "module": 25,
   "type": "single",
   "question": "What does the term total throughput refer to in network profiling?",
   "options": [
    "The amount of data from a source to a destination in a period of time",
    "The number of open ports on a server",
    "The time between the start and end of a flow",
    "The number of users logged in to a host"
   ],
   "correct": [
    0
   ],
   "explanation": "Session duration describes time, and total throughput describes the amount of data.",
   "image": null,
   "set": 1
  },
  {
   "id": "px23",
   "module": 26,
   "type": "single",
   "question": "What is the goal of risk management in an organization?",
   "options": [
    "To reduce threats to an acceptable level and maintain it",
    "To remove every possible threat forever",
    "To buy the most expensive controls",
    "To transfer all risks to employees"
   ],
   "correct": [
    0
   ],
   "explanation": "Risk cannot be zero, so it is reduced to an acceptable level.",
   "image": null,
   "set": 1
  },
  {
   "id": "px25",
   "module": 27,
   "type": "single",
   "question": "What is the first step in the digital forensics process defined by NIST SP 800-86?",
   "options": [
    "Collection",
    "Examination",
    "Analysis",
    "Reporting"
   ],
   "correct": [
    0
   ],
   "explanation": "The order is collection, examination, analysis, and reporting.",
   "image": null,
   "set": 1
  },
  {
   "id": "px27",
   "module": 21,
   "type": "single",
   "question": "An alert is generated, and the investigation verifies that an exploit has occurred. Which classification is this?",
   "options": [
    "True positive",
    "False positive",
    "True negative",
    "False negative"
   ],
   "correct": [
    0
   ],
   "explanation": "The alert exists, and the incident is real.",
   "image": null,
   "set": 1
  },
  {
   "id": "px29",
   "module": 19,
   "type": "single",
   "question": "Which protocol can be used to create a covert channel with tools such as LOKI for data exfiltration?",
   "options": [
    "ICMP",
    "NTP",
    "ARP",
    "SNMP"
   ],
   "correct": [
    0
   ],
   "explanation": "ICMP tunneling hides data inside ICMP packets.",
   "image": null,
   "set": 1
  },
  {
   "id": "px31",
   "module": 21,
   "type": "single",
   "question": "Which of the following best describes Security Onion?",
   "options": [
    "An open-source suite of network security monitoring tools on Ubuntu Linux",
    "A commercial firewall made by Cisco",
    "A cloud service that stores backups",
    "A standard for exchanging threat data"
   ],
   "correct": [
    0
   ],
   "explanation": "Security Onion includes tools such as Sguil, Kibana, Zeek, and Snort.",
   "image": null,
   "set": 1
  },
  {
   "id": "px33",
   "module": 23,
   "type": "single",
   "question": "How do SOAR systems primarily differ from SIEM systems?",
   "options": [
    "SOAR automates response, while SIEM focuses on correlation and reporting",
    "SOAR captures packets, while SIEM encrypts them",
    "SOAR replaces firewalls, while SIEM replaces antivirus",
    "SOAR works offline, while SIEM works only in the cloud"
   ],
   "correct": [
    0
   ],
   "explanation": "SOAR can respond to low-level events without human intervention.",
   "image": null,
   "set": 1
  },
  {
   "id": "p234",
   "module": 13,
   "type": "single",
   "question": "Which of the following is not a type of access control?",
   "options": [
    "Vertical access control",
    "Horizontal access control",
    "Role based access control",
    "Context sensitive access control"
   ],
   "correct": [
    2
   ],
   "explanation": "Vertical, horizontal, and context-dependent are types of access control. Role-based access control is a model.",
   "image": null,
   "set": 2
  },
  {
   "id": "p236",
   "module": 13,
   "type": "single",
   "question": "Which operation is authorization, not authentication?",
   "options": [
    "Verifying a password",
    "Scanning an iris",
    "Granting access to email after successful login",
    "Entering a one-time password"
   ],
   "correct": [
    2
   ],
   "explanation": "Authentication proves identity. Authorization gives access to a resource.",
   "image": null,
   "set": 2
  },
  {
   "id": "p238",
   "module": 26,
   "type": "single",
   "question": "Which type of cybersecurity control is frequently neglected, even though a simple audit can often detect malicious activity that would otherwise go unnoticed?",
   "options": [
    "Preventive controls",
    "Detective controls",
    "Audit controls",
    "Corrective controls"
   ],
   "correct": [
    2
   ],
   "explanation": "Audit records can reveal activity that nobody noticed.",
   "image": null,
   "set": 2
  },
  {
   "id": "p240",
   "module": 18,
   "type": "single",
   "question": "According to the lecture, which statement is true regarding collisions in modern hash functions?",
   "options": [
    "Collisions are impossible for any input",
    "Collisions can occur if the input size exceeds the hash size",
    "Collisions are guaranteed to be absent for all input sizes",
    "Collisions are inevitable even for smaller inputs"
   ],
   "correct": [
    1
   ],
   "explanation": "The digest has a fixed length, so different long inputs can produce the same hash.",
   "image": null,
   "set": 2
  },
  {
   "id": "p242",
   "module": 14,
   "type": "single",
   "question": "Which of the following is not a recommendation for ACL placement in a network?",
   "options": [
    "Place standard ACLs as close as possible to the traffic source",
    "Place extended ACLs as close as possible to the traffic source",
    "Apply only one ACL per interface per direction",
    "Always filter from the most specific rules to the most general"
   ],
   "correct": [
    0
   ],
   "explanation": "A standard ACL should be placed close to the destination, not the source.",
   "image": null,
   "set": 2
  },
  {
   "id": "p244",
   "module": 15,
   "type": "single",
   "question": "Which limitation of stateless firewalls allows fragmented IP packets to bypass filtering?",
   "options": [
    "They inspect only Layer 7 data",
    "They cannot reassemble fragments to examine TCP headers",
    "They require complex rule syntax",
    "They drop all non-TCP traffic"
   ],
   "correct": [
    1
   ],
   "explanation": "Only the first fragment contains the TCP header, and a stateless filter does not reassemble fragments.",
   "image": null,
   "set": 2
  },
  {
   "id": "p246",
   "module": 16,
   "type": "single",
   "question": "Which describes the rule for self-zone traffic when the router is both source and destination and a policy-map exists?",
   "options": [
    "PASS",
    "DROP",
    "INSPECT",
    "DEFAULT"
   ],
   "correct": [
    2
   ],
   "explanation": "If a zone pair with a policy exists for the self zone, the traffic is inspected.",
   "image": null,
   "set": 2
  },
  {
   "id": "p248",
   "module": 17,
   "type": "single",
   "question": "Which of the following scenarios does not represent a virtualization environment vulnerability?",
   "options": [
    "VM sprawl, when too many underutilized VMs consume resources beyond needs",
    "VM escape, where a guest VM gains access to the host OS",
    "A Type 1 hypervisor vulnerability allowing remote code execution",
    "Using a Type II hypervisor to run multiple operating systems on a host"
   ],
   "correct": [
    3
   ],
   "explanation": "Running several operating systems on one host is the normal purpose of a hypervisor.",
   "image": null,
   "set": 2
  },
  {
   "id": "p250",
   "module": 18,
   "type": "single",
   "question": "What is the primary purpose of the Diffie-Hellman algorithm in cryptographic communications?",
   "options": [
    "To allow two parties to create a shared secret key without transmitting it over the network",
    "To generate digital signatures for message authentication",
    "To produce a public-private key pair for asymmetric encryption",
    "To securely hash messages ensuring data integrity"
   ],
   "correct": [
    0
   ],
   "explanation": "Diffie-Hellman creates a shared secret without sending it.",
   "image": null,
   "set": 2
  },
  {
   "id": "p252",
   "module": 19,
   "type": "single",
   "question": "One of the challenges introduced by NAT/PAT in security monitoring is:",
   "options": [
    "The requirement for static IP addressing internally",
    "Loss of encryption for traffic leaving the network",
    "Difficulty in mapping internal IP addresses to external addresses during log analysis",
    "Increased risk of unauthorized wireless access"
   ],
   "correct": [
    2
   ],
   "explanation": "Many inside hosts share one public address, so logs do not show the real source.",
   "image": null,
   "set": 2
  },
  {
   "id": "p254",
   "module": 20,
   "type": "single",
   "question": "Host logs that are collected centrally primarily provide information about:",
   "options": [
    "Application-layer transaction details",
    "End device activities, such as login and command execution events",
    "Statistical summaries of network flows",
    "Proxy server URL filtering events"
   ],
   "correct": [
    1
   ],
   "explanation": "Host logs show what happened on the device, such as logins and commands.",
   "image": null,
   "set": 2
  },
  {
   "id": "p256",
   "module": 21,
   "type": "single",
   "question": "The Sguil console displays several key fields for an alert. Which pair of fields commonly indicates how many times a correlated event has been observed and when the first event was detected?",
   "options": [
    "Sensor ID and Alert ID",
    "Alert Count (CNT) and Timestamp (Date/Time)",
    "Source IP and Destination IP",
    "Protocol and Port Information"
   ],
   "correct": [
    1
   ],
   "explanation": "CNT shows the number of correlated events, and Date/Time shows the first one.",
   "image": null,
   "set": 2
  },
  {
   "id": "p258",
   "module": 22,
   "type": "single",
   "question": "Which of the following laws or standards is specifically designed to protect payment cardholder data and impose severe penalties on noncompliant organizations?",
   "options": [
    "Gramm-Leach-Bliley Act (GLBA)",
    "Sarbanes-Oxley Act (SOX)",
    "Payment Card Industry Data Security Standard (PCI DSS)",
    "Health Insurance Portability and Accountability Act (HIPAA)"
   ],
   "correct": [
    2
   ],
   "explanation": "PCI DSS protects payment card data.",
   "image": null,
   "set": 2
  },
  {
   "id": "p260",
   "module": 20,
   "type": "single",
   "question": "In a SIEM system, what is the primary purpose of correlation?",
   "options": [
    "To generate alerts based on single log entries",
    "To securely store log files over extended retention periods",
    "To provide detailed forensic analysis solely at the packet level",
    "To consolidate duplicate events and link disparate log data for faster threat detection"
   ],
   "correct": [
    3
   ],
   "explanation": "Correlation links related events from different sources.",
   "image": null,
   "set": 2
  },
  {
   "id": "p262",
   "module": 24,
   "type": "single",
   "question": "Which security operations platform is offered by FireEye and integrates multiple security tools with threat intelligence into a cloud-hosted solution?",
   "options": [
    "AIS",
    "Talos",
    "FireEye Helix",
    "Mitre"
   ],
   "correct": [
    2
   ],
   "explanation": "Helix is the cloud-hosted platform of FireEye.",
   "image": null,
   "set": 2
  },
  {
   "id": "p264",
   "module": 25,
   "type": "single",
   "question": "What is a key function of mobile device management (MDM) for lost or stolen devices?",
   "options": [
    "Manual software reinstallation",
    "Local log file analysis",
    "Remote disablement and encryption",
    "Reset user password policies"
   ],
   "correct": [
    2
   ],
   "explanation": "MDM can disable a lost device and encrypt its data.",
   "image": null,
   "set": 2
  },
  {
   "id": "p266",
   "module": 24,
   "type": "single",
   "question": "What is the primary purpose of the MITRE ATT&CK framework?",
   "options": [
    "Categorize organizational assets",
    "Describe ransomware architecture",
    "Model threat actor behavior using tactics, techniques, and procedures",
    "Document security policy frameworks"
   ],
   "correct": [
    2
   ],
   "explanation": "ATT&CK describes adversary tactics, techniques, and procedures.",
   "image": null,
   "set": 2
  },
  {
   "id": "p268",
   "module": 19,
   "type": "single",
   "question": "Which email protocol is typically used to send messages between mail servers and has been exploited in past data exfiltration incidents?",
   "options": [
    "POP3",
    "SMTP",
    "IMAP",
    "HTTP"
   ],
   "correct": [
    1
   ],
   "explanation": "SMTP sends mail between servers. IMAP and POP3 download it.",
   "image": null,
   "set": 2
  },
  {
   "id": "p270",
   "module": 15,
   "type": "single",
   "question": "A firewall is best described as a system that:",
   "options": [
    "Encrypts all traffic between two hosts",
    "Scans for malware on end-user devices",
    "Balances load across multiple servers",
    "Enforces an access control policy between networks"
   ],
   "correct": [
    3
   ],
   "explanation": "A firewall enforces an access control policy between networks.",
   "image": null,
   "set": 2
  },
  {
   "id": "px0",
   "module": 1,
   "type": "single",
   "question": "The Google Play Instant feature allows users to:",
   "options": [
    "Launch applications without downloading the APK",
    "Install applications from unknown sources",
    "Encrypt applications on the device",
    "Update applications without a network"
   ],
   "correct": [
    0
   ],
   "explanation": "Google Play Instant opens a small part of an app without full installation.",
   "image": null,
   "set": 2
  },
  {
   "id": "px2",
   "module": 13,
   "type": "single",
   "question": "Which of the following is not an authentication factor?",
   "options": [
    "Email address",
    "Password",
    "Fingerprint",
    "Smart card"
   ],
   "correct": [
    0
   ],
   "explanation": "Factors are something you know, have, or are. An email address only identifies the user.",
   "image": null,
   "set": 2
  },
  {
   "id": "px4",
   "module": 18,
   "type": "single",
   "question": "Cryptology includes:",
   "options": [
    "Cryptography and cryptanalysis",
    "Steganography and compression",
    "Hashing and backups",
    "Authentication and accounting"
   ],
   "correct": [
    0
   ],
   "explanation": "Cryptography creates codes, and cryptanalysis breaks them.",
   "image": null,
   "set": 2
  },
  {
   "id": "px6",
   "module": 14,
   "type": "single",
   "question": "What is the wildcard mask for the network 192.168.3.32/28 (subnet mask 255.255.255.240)?",
   "options": [
    "0.0.0.15",
    "0.0.0.16",
    "0.0.0.31",
    "0.0.0.240"
   ],
   "correct": [
    0
   ],
   "explanation": "255.255.255.255 - 255.255.255.240 = 0.0.0.15.",
   "image": null,
   "set": 2
  },
  {
   "id": "px8",
   "module": 15,
   "type": "single",
   "question": "Which of the following is not a benefit of a packet-filtering firewall?",
   "options": [
    "Ability to filter dynamic port negotiations",
    "Low impact on network performance",
    "Easy implementation",
    "Low cost"
   ],
   "correct": [
    0
   ],
   "explanation": "Packet filters cannot follow protocols that negotiate ports dynamically.",
   "image": null,
   "set": 2
  },
  {
   "id": "px10",
   "module": 16,
   "type": "single",
   "question": "What is the correct sequence for configuring the main ZPF elements?",
   "options": [
    "zone, class-map, policy-map, zone-pair, interface",
    "interface, zone-pair, policy-map, class-map, zone",
    "policy-map, class-map, zone, interface, zone-pair",
    "zone-pair, zone, class-map, interface, policy-map"
   ],
   "correct": [
    0
   ],
   "explanation": "Course order: create zones, identify traffic, define an action, create the zone pair, and assign interfaces.",
   "image": null,
   "set": 2
  },
  {
   "id": "px12",
   "module": 18,
   "type": "single",
   "question": "Which of the following is not a property of a cryptographic hash function?",
   "options": [
    "Guaranteed absence of collisions for any inputs",
    "Fixed length of the output",
    "One-way calculation",
    "Input of any length"
   ],
   "correct": [
    0
   ],
   "explanation": "Collisions are very hard to find, but they are not impossible.",
   "image": null,
   "set": 2
  },
  {
   "id": "px14",
   "module": 18,
   "type": "single",
   "question": "Which statement best explains the purpose of salting in password hashing?",
   "options": [
    "A unique random string makes equal passwords produce different hashes",
    "A secret key makes it possible to decrypt the password",
    "A shorter hash makes the login process faster",
    "A certificate proves the identity of the user"
   ],
   "correct": [
    0
   ],
   "explanation": "Salt makes precomputed tables useless.",
   "image": null,
   "set": 2
  },
  {
   "id": "px16",
   "module": 13,
   "type": "single",
   "question": "Which recommendation is not part of access management best practices?",
   "options": [
    "Caching user privileges on the client side",
    "Denying access by default",
    "Checking privileges on the server",
    "Applying least privilege"
   ],
   "correct": [
    0
   ],
   "explanation": "A user can change data on the client, so privileges must be checked on the server.",
   "image": null,
   "set": 2
  },
  {
   "id": "px18",
   "module": 13,
   "type": "single",
   "question": "Which procedure does not belong to the authentication stage?",
   "options": [
    "Generating an access-rights report",
    "Entering a password",
    "Scanning a fingerprint",
    "Checking a one-time code"
   ],
   "correct": [
    0
   ],
   "explanation": "A report is part of auditing. Authentication only verifies identity.",
   "image": null,
   "set": 2
  },
  {
   "id": "px20",
   "module": 14,
   "type": "single",
   "question": "What happens to a packet if none of the ACEs in an ACL match its parameters?",
   "options": [
    "It is dropped by the implicit deny any",
    "It is forwarded by default",
    "It is sent back to the source",
    "It is stored in the log only"
   ],
   "correct": [
    0
   ],
   "explanation": "Every ACL ends with a hidden deny statement.",
   "image": null,
   "set": 2
  },
  {
   "id": "px22",
   "module": 25,
   "type": "single",
   "question": "Which CVSS metric group accounts for factors that change over time?",
   "options": [
    "Temporal",
    "Environmental",
    "Base",
    "Exploitability"
   ],
   "correct": [
    0
   ],
   "explanation": "Temporal metrics change over time. Environmental metrics depend on the organization, and Base metrics are constant.",
   "image": null,
   "set": 2
  },
  {
   "id": "px24",
   "module": 26,
   "type": "single",
   "question": "Which risk mitigation strategy moves the risk to another party, for example by purchasing insurance?",
   "options": [
    "Risk transfer",
    "Risk acceptance",
    "Risk avoidance",
    "Risk reduction"
   ],
   "correct": [
    0
   ],
   "explanation": "Insurance and outsourcing transfer the risk.",
   "image": null,
   "set": 2
  },
  {
   "id": "px26",
   "module": 18,
   "type": "single",
   "question": "Which of the following is NOT provided by digital signatures?",
   "options": [
    "Confidentiality of the message content",
    "Integrity of the message",
    "Authenticity of the sender",
    "Non-repudiation"
   ],
   "correct": [
    0
   ],
   "explanation": "A signature does not encrypt the message.",
   "image": null,
   "set": 2
  },
  {
   "id": "px28",
   "module": 18,
   "type": "single",
   "question": "Which statement distinguishes a block cipher from a stream cipher?",
   "options": [
    "A block cipher encrypts fixed-size blocks, and a stream cipher encrypts one bit or byte at a time",
    "A block cipher uses no key, and a stream cipher uses two keys",
    "A block cipher works only with files, and a stream cipher works only with video",
    "A block cipher creates a digest, and a stream cipher creates a signature"
   ],
   "correct": [
    0
   ],
   "explanation": "Typical blocks are 64 or 128 bits.",
   "image": null,
   "set": 2
  },
  {
   "id": "px30",
   "module": 21,
   "type": "single",
   "question": "Which text pattern triggers the alert in the Snort rule tested on the testmyids site?",
   "options": [
    "\"uid=0(root)\"",
    "\"cmd=admin(user)\"",
    "\"id=1(guest)\"",
    "\"pwd=root(sudo)\""
   ],
   "correct": [
    0
   ],
   "explanation": "The page returns uid=0(root) gid=0(root). Check the exact text in your slides, because some variants show gid=0(root).",
   "image": null,
   "set": 2
  },
  {
   "id": "px32",
   "module": 22,
   "type": "single",
   "question": "Which category of the National Cybersecurity Workforce Framework looks into cybersecurity events and attacks?",
   "options": [
    "Investigate",
    "Oversee and govern",
    "Securely provision",
    "Operate and maintain"
   ],
   "correct": [
    0
   ],
   "explanation": "Investigate covers events and crimes. Oversee and govern covers leadership.",
   "image": null,
   "set": 2
  },
  {
   "id": "px34",
   "module": 20,
   "type": "single",
   "question": "Which tool is a widely used packet analyzer for capturing and analyzing network traffic in real time?",
   "options": [
    "Wireshark",
    "Nessus",
    "Splunk",
    "Tripwire"
   ],
   "correct": [
    0
   ],
   "explanation": "Wireshark is a protocol analyzer. Nessus is a vulnerability scanner.",
   "image": null,
   "set": 2
  },
  {
   "id": "p81",
   "module": 5,
   "type": "single",
   "question": "Why do WLANs use CSMA/CA instead of CSMA/CD?",
   "options": [
    "CSMA/CD provides encryption, which Wi-Fi does not support",
    "Wireless clients cannot detect collisions while transmitting, so they avoid collisions rather than detect them",
    "Wi-Fi is full-duplex, so collision detection is unnecessary",
    "Ethernet requires CSMA/CA but Wi-Fi requires CSMA/CD"
   ],
   "correct": [
    1
   ],
   "explanation": "Wi-Fi is half-duplex, so a client cannot hear a collision while it is sending.",
   "image": null,
   "set": 3
  },
  {
   "id": "p136",
   "module": 5,
   "type": "single",
   "question": "In an 802.11 data frame, which field most directly identifies the type of wireless frame and includes subfields like protocol version and security settings?",
   "options": [
    "Sequence Control",
    "FCS",
    "Duration",
    "Frame Control"
   ],
   "correct": [
    3
   ],
   "explanation": "Frame Control contains the frame type, protocol version, and security settings.",
   "image": null,
   "set": 3
  },
  {
   "id": "p125",
   "module": 8,
   "type": "single",
   "question": "Which statement about Linux distributions (distros) is accurate?",
   "options": [
    "A distro is a hardware abstraction layer for Windows",
    "A distro packages the Linux kernel with tools and software maintained by an organization/community",
    "A distro is a proprietary OS unrelated to the Linux kernel",
    "A distro is only a GUI theme package"
   ],
   "correct": [
    1
   ],
   "explanation": "A distro combines the Linux kernel with packages and tools.",
   "image": null,
   "set": 3
  },
  {
   "id": "p90",
   "module": 9,
   "type": "single",
   "question": "Which administrator action most directly reduces attack surface on an endpoint?",
   "options": [
    "Increase screen brightness",
    "Remove unnecessary programs and services",
    "Disable logging",
    "Use default passwords for consistency"
   ],
   "correct": [
    1
   ],
   "explanation": "Fewer programs and services mean fewer vulnerabilities that can be attacked.",
   "image": null,
   "set": 3
  },
  {
   "id": "p93",
   "module": 1,
   "type": "single",
   "question": "Why can a hoax cause disruption similar to actual breach?",
   "options": [
    "It changes MAC addresses on the LAN",
    "It can trigger panic, downtime, and poor decisions even if false",
    "It automatically encrypts disks",
    "It forces DNS recursion"
   ],
   "correct": [
    1
   ],
   "explanation": "A false alarm can still stop work and cause panic.",
   "image": null,
   "set": 3
  },
  {
   "id": "p133",
   "module": 10,
   "type": "single",
   "question": "In the cybersecurity cube, which dimension captures confidentiality, integrity, and availability?",
   "options": [
    "Safeguards",
    "Security principles",
    "Threat domains",
    "Data states"
   ],
   "correct": [
    1
   ],
   "explanation": "Confidentiality, integrity, and availability are the security principles.",
   "image": null,
   "set": 3
  },
  {
   "id": "p139",
   "module": 1,
   "type": "single",
   "question": "In a simulated incident, an employee is convinced to provide VPN credentials after the attacker claims to be IT. Which social engineering element is primarily being used?",
   "options": [
    "Exploitation of a buffer overflow in the VPN client",
    "A man-in-the-middle at Layer 2 using ARP spoofing",
    "Deception through a believable pretext to influence the victim's decision",
    "Integrity verification via hashing to bypass MFA"
   ],
   "correct": [
    2
   ],
   "explanation": "Pretexting uses an invented story to make the victim give information.",
   "image": null,
   "set": 3
  },
  {
   "id": "p102",
   "module": 10,
   "type": "single",
   "question": "Disposal method to mitigate dumpster diving?",
   "options": [
    "Shred or store in burn bags until destroyed",
    "Encrypt only the filenames",
    "Compress and archive files",
    "Store in shared SMB folder"
   ],
   "correct": [
    0
   ],
   "explanation": "Sensitive paper documents should be shredded or destroyed.",
   "image": null,
   "set": 3
  },
  {
   "id": "p135",
   "module": 3,
   "type": "single",
   "question": "In Wireshark, a security analyst compares two IPv4 packets and notices a TTL of 82 in one and a much smaller TTL in the other. What does TTL primarily help with?",
   "options": [
    "Negotiating encryption keys for confidentiality",
    "Limiting packet lifetime to prevent indefinite routing loops",
    "Selecting the TCP congestion control algorithm",
    "Performing end-to-end retransmissions at Layer 3"
   ],
   "correct": [
    1
   ],
   "explanation": "Each router decreases the TTL by 1, and at 0 the packet is dropped.",
   "image": null,
   "set": 3
  },
  {
   "id": "p108",
   "module": 3,
   "type": "single",
   "question": "TCP SYN bursts, source IP changes every packet, L2 MAC stays constant — which weakness?",
   "options": [
    "IP does not validate that the source IP address actually belongs to the sender",
    "IP requires a three-way handshake before a packet is accepted",
    "IP automatically retransmits lost packets, masking the true sender",
    "IP encrypts header fields by default, allowing header spoofing"
   ],
   "correct": [
    0
   ],
   "explanation": "IP does not check whether the source address really belongs to the sender.",
   "image": null,
   "set": 3
  },
  {
   "id": "p111",
   "module": 1,
   "type": "single",
   "question": "Awareness poster reducing susceptibility to scarcity and consensus — which slogan?",
   "options": [
    "Trust the first result in your browser",
    "Everyone is doing it — join now",
    "Limited time! Act fast!",
    "Pause and validate: popularity or scarcity is not proof of legitimacy"
   ],
   "correct": [
    3
   ],
   "explanation": "The slogan teaches users not to trust popularity or scarcity.",
   "image": null,
   "set": 3
  },
  {
   "id": "p116",
   "module": 19,
   "type": "single",
   "question": "In the DNS Traffic lab, why is clearing the DNS cache before capturing packets important?",
   "options": [
    "It increases the chance you will observe a fresh DNS query/response exchange",
    "It changes the MAC address of the NIC",
    "It disables recursive queries",
    "It forces TCP retransmissions to appear"
   ],
   "correct": [
    0
   ],
   "explanation": "With an empty cache, the computer must send a new DNS query that can be captured.",
   "image": null,
   "set": 3
  },
  {
   "id": "p122",
   "module": 19,
   "type": "single",
   "question": "For macOS in the lab, the suggested cache-flush command is:",
   "options": [
    "systemd-resolve --flush-caches",
    "sudo service nscd restart",
    "ipconfig /flushdns",
    "sudo killall -HUP mDNSResponder"
   ],
   "correct": [
    3
   ],
   "explanation": "On macOS the cache is cleared by restarting mDNSResponder. ipconfig /flushdns is for Windows.",
   "image": null,
   "set": 3
  },
  {
   "id": "p127",
   "module": 4,
   "type": "single",
   "question": "A DNS open resolver responds to queries from outside its administrative domain. Why is this configuration risky?",
   "options": [
    "It can be abused for malicious activities such as amplification and cache poisoning against others",
    "It automatically prevents spoofed UDP responses",
    "It forces all clients to use DNSSEC, eliminating attacks",
    "It is only risky on private networks, not the internet"
   ],
   "correct": [
    0
   ],
   "explanation": "An open resolver answers anyone, so attackers use it for amplification and cache poisoning.",
   "image": null,
   "set": 3
  },
  {
   "id": "p141",
   "module": 7,
   "type": "single",
   "question": "Which statement correctly contrasts User Mode vs Kernel Mode in Windows?",
   "options": [
    "User Mode executes device drivers; Kernel Mode executes only GUI apps",
    "Kernel Mode is sandboxed; User Mode is unrestricted",
    "Kernel Mode has higher privileges and direct hardware access; User Mode is restricted and isolated",
    "User Mode can directly modify HAL; Kernel Mode cannot"
   ],
   "correct": [
    2
   ],
   "explanation": "Kernel mode has full access to hardware. User mode applications are isolated.",
   "image": null,
   "set": 3
  },
  {
   "id": "p148",
   "module": 1,
   "type": "single",
   "question": "In the lab's context, the fastest way to reduce organizational risk from social engineering is to:",
   "options": [
    "Block all UDP traffic permanently",
    "Combine awareness training with enforceable policies and verification procedures",
    "Rely only on antivirus signatures",
    "Allow guest Wi-Fi to access internal devices"
   ],
   "correct": [
    1
   ],
   "explanation": "Training works best together with policies and verification procedures.",
   "image": null,
   "set": 3
  },
  {
   "id": "p196",
   "module": 20,
   "type": "single",
   "question": "Which lab artifact is opened in Wireshark in the MySQL injection exercise?",
   "options": [
    "A Windows registry hive",
    "A .pcap capture file",
    "An ACL config snippet",
    "A VirtualBox snapshot"
   ],
   "correct": [
    1
   ],
   "explanation": "Wireshark opens packet captures stored in .pcap files.",
   "image": null,
   "set": 3
  },
  {
   "id": "p212",
   "module": 4,
   "type": "single",
   "question": "The slides describe one DNS tunneling detection clue as:",
   "options": [
    "Only TCP ACK packets",
    "Only AAAA records",
    "Queries longer than average or suspicious domain names",
    "Queries shorter than average"
   ],
   "correct": [
    2
   ],
   "explanation": "Long queries and suspicious names are signs of DNS tunneling.",
   "image": null,
   "set": 3
  },
  {
   "id": "p215",
   "module": 4,
   "type": "single",
   "question": "Why is the attacker's IP significant when investigating the café hacker laptop activity?",
   "options": [
    "It equals the router's MAC address",
    "It is always 127.0.0.1",
    "It identifies the UPS feed",
    "It matches the DNS server address distributed via DHCP to victims"
   ],
   "correct": [
    3
   ],
   "explanation": "The rogue DHCP server gives victims the attacker's address as the DNS server.",
   "image": null,
   "set": 3
  },
  {
   "id": "p225",
   "module": 4,
   "type": "single",
   "question": "In the home network portion, why can pings to 192.168.100.101 become successful after initial timeouts?",
   "options": [
    "ARP resolution / simulation convergence delay",
    "DNS cache cleared",
    "ACL 11 removed automatically",
    "TCP handshake completed"
   ],
   "correct": [
    0
   ],
   "explanation": "The first pings fail while ARP resolves the MAC address.",
   "image": null,
   "set": 3
  },
  {
   "id": "p276",
   "module": 12,
   "type": "single",
   "question": "A perimeter fence of 2.5 meters provides which level of deterrence/delay according to typical guidance?",
   "options": [
    "It is always unclimbable for any intruder",
    "It eliminates the need for maintenance and inspections",
    "2.5m provides limited delay to a determined intruder",
    "It provides cryptographic authentication"
   ],
   "correct": [
    2
   ],
   "explanation": "A 2.5 m fence delays a determined intruder only for a limited time.",
   "image": null,
   "set": 3
  },
  {
   "id": "p280",
   "module": 11,
   "type": "single",
   "question": "In defense-in-depth, why is 'data' sometimes described as the greatest asset?",
   "options": [
    "Because it replaces the need for authentication",
    "Because it often has the highest value/sensitivity and is the primary target for threat actors",
    "Because it automatically patches vulnerabilities",
    "Because it physically blocks intruders like a fence"
   ],
   "correct": [
    1
   ],
   "explanation": "Data is the most valuable asset and the main target of attackers.",
   "image": null,
   "set": 3
  },
  {
   "id": "p288",
   "module": 14,
   "type": "single",
   "question": "Wildcard 0.0.0.255 corresponds to:",
   "options": [
    "Host /32",
    "/16 network",
    "/8 network",
    "/24 network"
   ],
   "correct": [
    3
   ],
   "explanation": "0.0.0.255 ignores the last octet, which matches a /24 network.",
   "image": null,
   "set": 3
  },
  {
   "id": "p294",
   "module": 4,
   "type": "single",
   "question": "Combining ACLs with DHCP snooping and DAI helps address:",
   "options": [
    "Anti-spoofing and L2/L3 integrity issues (e.g., ARP/DHCP spoofing)",
    "Spell checking",
    "Wireshark install",
    "Power surges"
   ],
   "correct": [
    0
   ],
   "explanation": "DHCP snooping and DAI block spoofed DHCP and ARP messages at Layer 2.",
   "image": null,
   "set": 3
  },
  {
   "id": "p297",
   "module": 4,
   "type": "single",
   "question": "A gratuitous ARP can be abused because:",
   "options": [
    "It prevents MiTM",
    "It uses TCP 53",
    "Hosts may update ARP tables based on unsolicited replies, enabling spoofing",
    "Only routers can send it"
   ],
   "correct": [
    2
   ],
   "explanation": "Hosts can accept unsolicited ARP replies, which makes poisoning possible.",
   "image": null,
   "set": 3
  },
  {
   "id": "p305",
   "module": 13,
   "type": "single",
   "question": "Zero Trust is described with three pillars. Which set best matches common Zero Trust pillars taught in security curricula?",
   "options": [
    "Encrypt everything, hide everything, deny all forever",
    "Verify explicitly, use least privilege, assume breach (continuous evaluation)",
    "Centralize DNS, decentralize routing, disable logs",
    "Use NAT, use VLANs, use ARP"
   ],
   "correct": [
    1
   ],
   "explanation": "Zero Trust: verify explicitly, use least privilege, and assume breach.",
   "image": null,
   "set": 3
  },
  {
   "id": "p312",
   "module": 9,
   "type": "single",
   "question": "Attack chain: infected USB + unpatched software + DNS tunneling over months. Their layered control set is:",
   "options": [
    "Disable Task Manager + change wallpaper + delete logs",
    "USB control/EDR + patch management + DNS egress monitoring/filtering",
    "Turn off ICMP + uninstall Wireshark + disable man pages",
    "Increase DHCP lease time + allow guest network + use admin/admin"
   ],
   "correct": [
    1
   ],
   "explanation": "USB control, patches, and DNS monitoring each stop one part of the attack chain.",
   "image": null,
   "set": 3
  },
  {
   "id": "p317",
   "module": 4,
   "type": "single",
   "question": "Which control is explicitly named as a DNS security software example in the slides?",
   "options": [
    "SGTF",
    "Cisco Umbrella",
    "Process Explorer",
    "VirtualBox"
   ],
   "correct": [
    1
   ],
   "explanation": "Cisco Umbrella protects against threats at the DNS level.",
   "image": null,
   "set": 3
  },
  {
   "id": "p337",
   "module": 1,
   "type": "single",
   "question": "Which defensive action best targets the specific risk created by shoulder surfing at an ATM?",
   "options": [
    "Shielding the keypad and using privacy screens to limit line-of-sight",
    "Clearing the DNS cache before entering the PIN",
    "Disabling ICMP echo-reply at the router",
    "Enabling full-disk encryption on the ATM"
   ],
   "correct": [
    0
   ],
   "explanation": "Shoulder surfing means watching the PIN, so the keypad should be shielded.",
   "image": null,
   "set": 3
  },
  {
   "id": "p346",
   "module": 4,
   "type": "single",
   "question": "In DNS tunneling using TXT records, splitting data into chunks is used to:",
   "options": [
    "Force authoritative servers to refuse recursion",
    "Embed encoded data in DNS query labels for gradual exfiltration/commands",
    "Reduce cache size",
    "Comply with Wireshark licensing"
   ],
   "correct": [
    1
   ],
   "explanation": "Data is split into small encoded chunks and sent in many queries.",
   "image": null,
   "set": 3
  },
  {
   "id": "p82",
   "module": 10,
   "type": "single",
   "question": "Which of the following is NOT a data state in the cybersecurity cube?",
   "options": [
    "Data in quarantine",
    "Data at rest (in storage)",
    "Data in process",
    "Data in transit"
   ],
   "correct": [
    0
   ],
   "explanation": "The three data states are at rest, in transit, and in process.",
   "image": null,
   "set": 4
  },
  {
   "id": "p137",
   "module": 4,
   "type": "single",
   "question": "On a LAN, hosts suddenly map the default gateway 192.168.10.1 to an unfamiliar MAC address. Which mechanism most likely enabled this without any host initiating a request?",
   "options": [
    "Unsolicited (gratuitous) ARP replies poisoning ARP caches",
    "DHCP lease renewal with a valid server ID",
    "TLS renegotiation updating session keys",
    "BGP route hijacking across the internet"
   ],
   "correct": [
    0
   ],
   "explanation": "A gratuitous ARP is an unsolicited reply, and hosts may store it in their ARP cache.",
   "image": null,
   "set": 4
  },
  {
   "id": "p115",
   "module": 1,
   "type": "single",
   "question": "An attacker targets a 'threat domain' by exploiting USB flash drive. Which statement best matches the definition of a threat domain?",
   "options": [
    "A software patch level that determines which CVEs apply to a host",
    "A cryptographic boundary that prevents any unauthorized traffic",
    "An area of control, authority, or protection that attackers can exploit to gain access to a system",
    "A legal jurisdiction where cybercrime laws are enforced"
   ],
   "correct": [
    2
   ],
   "explanation": "A threat domain is an area of control, authority, or protection that attackers can exploit.",
   "image": null,
   "set": 4
  },
  {
   "id": "p147",
   "module": 8,
   "type": "single",
   "question": "Linux is often preferred in SOC environments partly because the CLI allows analysts to:",
   "options": [
    "Disable all network interfaces to prevent attacks",
    "Avoid logs so attackers cannot trace actions",
    "Perform powerful tasks remotely and with fine-grained control, with lower resource overhead than GUIs",
    "Force Windows-only tools to run natively without compatibility layers"
   ],
   "correct": [
    2
   ],
   "explanation": "The Linux CLI is powerful, works remotely, and uses few resources.",
   "image": null,
   "set": 4
  },
  {
   "id": "p94",
   "module": 4,
   "type": "single",
   "question": "DNS open resolver responds to outside queries — why risky?",
   "options": [
    "It automatically prevents spoofed UDP responses",
    "It can be abused for amplification and cache poisoning against others",
    "It forces all clients to use DNSSEC, eliminating attacks",
    "It is only risky on private networks, not the internet"
   ],
   "correct": [
    1
   ],
   "explanation": "An open resolver answers anyone, so attackers use it for amplification and cache poisoning.",
   "image": null,
   "set": 4
  },
  {
   "id": "p97",
   "module": 1,
   "type": "single",
   "question": "USB baiting attack is effective because it exploits primarily:",
   "options": [
    "ARP cache timeouts",
    "Strict PKI validation failures",
    "Human curiosity/greed plus removable media trust",
    "DNS recursive resolver misconfiguration"
   ],
   "correct": [
    2
   ],
   "explanation": "Baiting works because people are curious and trust removable media.",
   "image": null,
   "set": 4
  },
  {
   "id": "p114",
   "module": 5,
   "type": "single",
   "question": "Address4 is typically missing from 802.11 frames in infrastructure mode because it is mainly used in which scenario?",
   "options": [
    "FCS error correction",
    "ESS roaming",
    "Ad hoc mode",
    "WPA2 Enterprise authentication"
   ],
   "correct": [
    2
   ],
   "explanation": "Address4 is used only in ad hoc mode.",
   "image": null,
   "set": 4
  },
  {
   "id": "p118",
   "module": 7,
   "type": "single",
   "question": "Alternate Data Streams (ADS) in NTFS are most relevant to security because they can be used to:",
   "options": [
    "Disable Event Viewer logging",
    "Replace the need for file permissions",
    "Encrypt entire volumes without keys",
    "Hide data within files in a way many tools may overlook"
   ],
   "correct": [
    3
   ],
   "explanation": "ADS attach hidden data to a file in NTFS.",
   "image": null,
   "set": 4
  },
  {
   "id": "p134",
   "module": 9,
   "type": "single",
   "question": "Why is establishing an operating system baseline important for security operations?",
   "options": [
    "It replaces the need for backups",
    "It guarantees no patches will ever be needed",
    "It provides a reference to detect deviations that may indicate vulnerabilities or compromise",
    "It forces all applications to run in kernel mode"
   ],
   "correct": [
    2
   ],
   "explanation": "A baseline shows normal behavior, so deviations can be detected.",
   "image": null,
   "set": 4
  },
  {
   "id": "p109",
   "module": 1,
   "type": "single",
   "question": "Which clue most strongly suggests pretexting in phone call to finance?",
   "options": [
    "Caller uses a misspelled URL",
    "Caller claims to be a supervisor and requests client account numbers \"for an audit\"",
    "Caller asks to click a link to pix.example.com",
    "Caller sends a USB drive by mail"
   ],
   "correct": [
    1
   ],
   "explanation": "The caller uses an invented reason, the audit, to get data. This is pretexting.",
   "image": null,
   "set": 4
  },
  {
   "id": "p138",
   "module": 2,
   "type": "single",
   "question": "A network breach leads to lawsuits, IP theft, and loss of revenue. Which statement best describes why network security is a business requirement?",
   "options": [
    "Network security only improves link speed and reduces latency",
    "Breaches disrupt operations and can create financial, legal, and safety consequences for organizations",
    "Network security is required solely to satisfy DNS resolution",
    "Network security only protects devices, not data or privacy"
   ],
   "correct": [
    1
   ],
   "explanation": "A breach can cause lost revenue, lawsuits, theft of intellectual property, and safety risks.",
   "image": null,
   "set": 4
  },
  {
   "id": "p119",
   "module": 19,
   "type": "single",
   "question": "In Wireshark, the lab filter that displays only DNS packets is:",
   "options": [
    "tcp.port == 53",
    "udp.port == 53",
    "dns.port == udp",
    "ip.addr == 53"
   ],
   "correct": [
    1
   ],
   "explanation": "Ordinary DNS queries use UDP port 53.",
   "image": null,
   "set": 4
  },
  {
   "id": "p124",
   "module": 19,
   "type": "single",
   "question": "Which command is used on Windows in the lab to clear the DNS resolver cache?",
   "options": [
    "netstat -r",
    "ipconfig /flushdns",
    "route -f",
    "arp -d *"
   ],
   "correct": [
    1
   ],
   "explanation": "ipconfig /flushdns clears the DNS cache in Windows.",
   "image": null,
   "set": 4
  },
  {
   "id": "p128",
   "module": 19,
   "type": "single",
   "question": "When you select a DNS query packet for www.cisco.com, which protocol layers should you expect to see (lab)?",
   "options": [
    "Ethernet II → IPv4 → UDP → DNS (query)",
    "802.11 → ARP → UDP → SMB",
    "PPP → IPv6 → ICMP → DNS",
    "Ethernet II → IPv4 → TCP → HTTP"
   ],
   "correct": [
    0
   ],
   "explanation": "A DNS query is carried in UDP, then IPv4, then an Ethernet frame.",
   "image": null,
   "set": 4
  },
  {
   "id": "p142",
   "module": 1,
   "type": "single",
   "question": "An influence campaign differs from a typical credential theft attempt because it primarily aims to:",
   "options": [
    "Change opinions/behaviors at scale using coordinated messaging",
    "Enumerate open TCP ports",
    "Modify ARP caches for MiTM",
    "Install VirtualBox"
   ],
   "correct": [
    0
   ],
   "explanation": "An influence campaign tries to change public opinion, not to steal credentials.",
   "image": null,
   "set": 4
  },
  {
   "id": "p150",
   "module": 1,
   "type": "single",
   "question": "Which statement best captures why a 'simple deception' can be a high-impact initial access vector (lab)?",
   "options": [
    "It requires kernel-level privileges",
    "It can bypass technical controls by convincing a user to act",
    "It bypasses hardware virtualization requirements",
    "It forces the DNS server to be authoritative"
   ],
   "correct": [
    1
   ],
   "explanation": "A person who is deceived can bypass technical controls.",
   "image": null,
   "set": 4
  },
  {
   "id": "p204",
   "module": 5,
   "type": "single",
   "question": "In the café rogue Wi-Fi scenario, the attacker laptop acting as both AP and client mainly enables:",
   "options": [
    "Disabling packet sniffing",
    "MiTM by attracting victims to a fake SSID and relaying/intercepting traffic",
    "Forcing WPA3 automatically",
    "Preventing DHCP from working"
   ],
   "correct": [
    1
   ],
   "explanation": "A fake access point puts the attacker between the victims and the network.",
   "image": null,
   "set": 4
  },
  {
   "id": "p213",
   "module": 1,
   "type": "single",
   "question": "The activity maps friends.example.com to the same IP as pix.example.com. This implies:",
   "options": [
    "DNS recursion is disabled",
    "Only IPv6 is used",
    "Legitimate sites share a CDN",
    "The attacker reuses a malicious host to serve multiple fraudulent domains"
   ],
   "correct": [
    3
   ],
   "explanation": "Several fake domains can point to one malicious server.",
   "image": null,
   "set": 4
  },
  {
   "id": "p216",
   "module": 4,
   "type": "single",
   "question": "When victims browse to friends.example.com after connecting, why can they be redirected to malware?",
   "options": [
    "ICMP echo is disabled",
    "DNS can be hijacked via attacker-controlled DHCP/DNS settings",
    "VirtualBox uses NAT",
    "ARP cannot resolve gateway"
   ],
   "correct": [
    1
   ],
   "explanation": "A false DNS server sends victims to malicious websites.",
   "image": null,
   "set": 4
  },
  {
   "id": "p272",
   "module": 12,
   "type": "single",
   "question": "In biometric systems, why are Type II errors often considered more critical for access control?",
   "options": [
    "They prevent any user enrollment",
    "They always increase throughput",
    "They falsely accept imposters, potentially granting unauthorized access",
    "They only affect availability, not security"
   ],
   "correct": [
    2
   ],
   "explanation": "A Type II error accepts an unauthorized person, which is more dangerous than a false rejection.",
   "image": null,
   "set": 4
  },
  {
   "id": "p278",
   "module": 14,
   "type": "single",
   "question": "Standard ACL cannot evaluate:",
   "options": [
    "Destination IPv4 address",
    "Permit/deny action",
    "Wildcard match on source",
    "Source IPv4 address"
   ],
   "correct": [
    0
   ],
   "explanation": "A standard ACL checks only the source address.",
   "image": null,
   "set": 4
  },
  {
   "id": "p281",
   "module": 14,
   "type": "single",
   "question": "An ACL applied 'out' on Serial0/0/0 may not affect LAN-to-LAN traffic because:",
   "options": [
    "LAN traffic may not exit that interface; it could be switched locally",
    "ACLs only work on DNS",
    "ICMP is exempt",
    "Serial ignores ACLs"
   ],
   "correct": [
    0
   ],
   "explanation": "An outbound ACL affects only traffic that leaves through that interface.",
   "image": null,
   "set": 4
  },
  {
   "id": "p289",
   "module": 10,
   "type": "single",
   "question": "Which method most directly checks file/data integrity as used in the module's Packet Tracer activities?",
   "options": [
    "Screen locks",
    "Backups",
    "Hashes or checksums",
    "Access control lists"
   ],
   "correct": [
    2
   ],
   "explanation": "A hash changes if the data changes, so it verifies integrity.",
   "image": null,
   "set": 4
  },
  {
   "id": "p295",
   "module": 13,
   "type": "single",
   "question": "In AAA, which component provides accountability by recording actions for auditing?",
   "options": [
    "Authorization",
    "Availability",
    "Authentication",
    "Accounting"
   ],
   "correct": [
    3
   ],
   "explanation": "Accounting records what users do.",
   "image": null,
   "set": 4
  },
  {
   "id": "p298",
   "module": 14,
   "type": "single",
   "question": "Which statement about removing ACLs is correct (lab)?",
   "options": [
    "no access-list [number] removes only that ACL; no access-list (no number) deletes all ACLs",
    "no ip access-group deletes ACL definition globally",
    "show access-lists removes ACLs",
    "no access-list deletes all ACLs regardless of number"
   ],
   "correct": [
    0
   ],
   "explanation": "no access-list with a number removes only that list. Be careful not to omit the number.",
   "image": null,
   "set": 4
  },
  {
   "id": "p306",
   "module": 11,
   "type": "single",
   "question": "Asset classification step that establishes accountability primarily involves:",
   "options": [
    "Identifying the owner for information assets and application software",
    "Encrypting all assets with the same key",
    "Publishing all asset inventories publicly",
    "Disabling logs to protect privacy"
   ],
   "correct": [
    0
   ],
   "explanation": "Accountability means that every asset has an identified owner.",
   "image": null,
   "set": 4
  },
  {
   "id": "p313",
   "module": 4,
   "type": "single",
   "question": "Primary mitigation for packet sniffer attacks is:",
   "options": [
    "Allow guest LAN access",
    "Encryption of traffic",
    "Disable systemd-resolved",
    "ARP gratuitous replies"
   ],
   "correct": [
    1
   ],
   "explanation": "Encrypted traffic cannot be read by a sniffer.",
   "image": null,
   "set": 4
  },
  {
   "id": "p322",
   "module": 1,
   "type": "single",
   "question": "Pretexting succeeds primarily because the attacker designs a scenario that causes the target to:",
   "options": [
    "Disable all browser cookies",
    "Prefer UDP over TCP for the session",
    "Reset their BIOS to defaults",
    "Treat the request as routine and disclose restricted information"
   ],
   "correct": [
    3
   ],
   "explanation": "A believable scenario makes the request look normal.",
   "image": null,
   "set": 4
  },
  {
   "id": "p342",
   "module": 4,
   "type": "single",
   "question": "Why can port scanning not be fully prevented?",
   "options": [
    "Ports are infinite",
    "Scanning can occur without ping sweeps; defenses can limit info but not stop all probes",
    "DNS must be disabled first",
    "Routers ignore scans"
   ],
   "correct": [
    1
   ],
   "explanation": "Port scanning cannot be fully prevented. An IPS and firewall only limit what is found.",
   "image": null,
   "set": 4
  },
  {
   "id": "p132",
   "module": 11,
   "type": "single",
   "question": "A company redesigns security to ensure business continuity if a single control fails. Which principle best matches using multiple, overlapping controls?",
   "options": [
    "Non-repudiation by default",
    "Security through obscurity",
    "Defense in depth (layered security controls)",
    "Single point of control"
   ],
   "correct": [
    2
   ],
   "explanation": "Defense in depth uses several layers, so the failure of one control does not expose everything.",
   "image": null,
   "set": 5
  },
  {
   "id": "p152",
   "module": 15,
   "type": "single",
   "question": "Web, Email, and SSL proxy firewalls most commonly provide what unique benefit compared to simple packet filters?",
   "options": [
    "Deep inspection of application-layer traffic and protocol sanity checks",
    "They replace the need for authentication entirely",
    "They only operate at Layer 2 using MAC filtering",
    "They eliminate all latency by bypassing routing"
   ],
   "correct": [
    0
   ],
   "explanation": "Proxy firewalls inspect application data. Packet filters see only Layers 3 and 4.",
   "image": null,
   "set": 5
  },
  {
   "id": "p144",
   "module": 9,
   "type": "single",
   "question": "A popup claims 'Your PC is infected' and urges installing a tool; clicking anywhere downloads malware. What threat is this?",
   "options": [
    "Rogue antivirus / scareware",
    "Patch management",
    "Baseline configuration",
    "Sandboxing"
   ],
   "correct": [
    0
   ],
   "explanation": "Rogue antivirus uses fake warnings to make the user install malware.",
   "image": null,
   "set": 5
  },
  {
   "id": "p146",
   "module": 10,
   "type": "single",
   "question": "A team decides whether to use encryption hardware modules vs software encryption. In the cube, this choice most directly maps to which dimension?",
   "options": [
    "Safeguards (technology choices)",
    "Security principles only",
    "ARP services",
    "Threat actor motivation"
   ],
   "correct": [
    0
   ],
   "explanation": "Technology is one of the three safeguards, with policy and practices, and people.",
   "image": null,
   "set": 5
  },
  {
   "id": "p131",
   "module": 2,
   "type": "single",
   "question": "A threat actor gains access by exploiting an externally exposed service on TCP port 53. What is the most accurate term for this path?",
   "options": [
    "A checksum",
    "An attack vector (a path used to access a host/server/network)",
    "A VLAN",
    "A baseline configuration"
   ],
   "correct": [
    1
   ],
   "explanation": "An attack vector is a path by which an attacker can reach a host, server, or network.",
   "image": null,
   "set": 5
  },
  {
   "id": "p98",
   "module": 4,
   "type": "single",
   "question": "Which statement best distinguishes passive vs active ARP poisoning?",
   "options": [
    "Passive only affects IPv6; active only affects IPv4",
    "Passive requires DNSSEC; active requires WPA2",
    "Passive steals/observes confidential info; active modifies data in transit or injects malicious data",
    "Passive blocks traffic; active only logs traffic"
   ],
   "correct": [
    2
   ],
   "explanation": "Passive ARP poisoning steals data. Active ARP poisoning modifies or injects data.",
   "image": null,
   "set": 5
  },
  {
   "id": "p101",
   "module": 1,
   "type": "single",
   "question": "Not a direct social engineering method but web traffic manipulation technique?",
   "options": [
    "Shoulder surfing",
    "Piggybacking",
    "Mantrap",
    "Watering hole attack"
   ],
   "correct": [
    3
   ],
   "explanation": "A watering hole attack infects a website. The other options are physical methods or controls.",
   "image": null,
   "set": 5
  },
  {
   "id": "p143",
   "module": 15,
   "type": "single",
   "question": "Which firewall limitation can turn a firewall into a single point of failure?",
   "options": [
    "Firewalls automatically detect all malware without updates",
    "Firewalls always increase bandwidth regardless of rules",
    "Firewalls cannot enforce access control policies by design",
    "Misconfiguration or reliance on a small number of choke-point devices for all transit traffic"
   ],
   "correct": [
    3
   ],
   "explanation": "If all traffic passes one badly configured firewall, its failure stops or exposes the network.",
   "image": null,
   "set": 5
  },
  {
   "id": "p107",
   "module": 1,
   "type": "single",
   "question": "Which attacker behavior is most consistent with impersonation tactic?",
   "options": [
    "Running ps -elf with sudo",
    "Registering a dynamic DNS domain",
    "Sending a benign newsletter to all employees",
    "Pretending to be a helpdesk clerk to request MFA codes"
   ],
   "correct": [
    3
   ],
   "explanation": "Impersonation means pretending to be another person.",
   "image": null,
   "set": 5
  },
  {
   "id": "p123",
   "module": 6,
   "type": "single",
   "question": "An IDS detects suspicious activity but does not block it; an IPS blocks inline. Which statement is correct?",
   "options": [
    "IDS requires user-mode drivers; IPS requires kernel-mode only",
    "IDS blocks traffic by default; IPS only logs events",
    "IDS is a physical barrier; IPS is an administrative control",
    "IDS is primarily detection/alerting; IPS is inline prevention/blocking"
   ],
   "correct": [
    3
   ],
   "explanation": "An IDS only detects and alerts. An IPS is inline and can block.",
   "image": null,
   "set": 5
  },
  {
   "id": "p113",
   "module": 3,
   "type": "single",
   "question": "Which IPv6 header characteristic most directly reduces router processing compared to IPv4?",
   "options": [
    "IPv6 embeds ARP directly in the base header",
    "A simplified fixed header with optional extension headers handled as needed",
    "IPv6 includes a checksum in the header for routers to recompute",
    "IPv6 requires NAT, reducing header complexity"
   ],
   "correct": [
    1
   ],
   "explanation": "IPv6 has a fixed simple header without a checksum, so routers process it faster.",
   "image": null,
   "set": 5
  },
  {
   "id": "p120",
   "module": 3,
   "type": "single",
   "question": "A packet capture shows traffic from 100.249.243.251 claiming to be from 100.249.243.188. Which IP design property enables this without breaking protocol rules?",
   "options": [
    "IP performs mutual authentication between endpoints",
    "IP requires ARP validation before forwarding any packet",
    "IP encrypts the header, so spoofing is indistinguishable",
    "IP does not validate whether the source IP address truly belongs to the sender"
   ],
   "correct": [
    3
   ],
   "explanation": "IP does not validate the source address, which makes spoofing possible.",
   "image": null,
   "set": 5
  },
  {
   "id": "p126",
   "module": 19,
   "type": "single",
   "question": "In Linux, the lab suggests checking the DNS caching utility by running systemctl status on which services?",
   "options": [
    "snmpd, netflowd, sshd",
    "nginx, apache2, sshd",
    "wireshark, tcpdump, tshark",
    "systemd-resolved, dnsmasq, nscd"
   ],
   "correct": [
    3
   ],
   "explanation": "systemd-resolved, dnsmasq, and nscd are services that can cache DNS in Linux.",
   "image": null,
   "set": 5
  },
  {
   "id": "p140",
   "module": 7,
   "type": "single",
   "question": "Why is the Windows registry considered a high-risk target for misconfiguration during security hardening?",
   "options": [
    "It centrally stores configuration settings, and unsafe edits can destabilize the OS or weaken security",
    "It automatically reverts any change after reboot",
    "It only stores temporary files and cannot affect security",
    "It is read-only by design for all users"
   ],
   "correct": [
    0
   ],
   "explanation": "The registry stores almost all Windows settings, so a wrong edit can break the system.",
   "image": null,
   "set": 5
  },
  {
   "id": "p145",
   "module": 1,
   "type": "single",
   "question": "A user receives an invoice scam email. Which 'defending against deception' control is most relevant?",
   "options": [
    "Disable TCP ACK filtering",
    "Remove ACL 11 from Serial0/0/0",
    "Flush DNS caches on macOS only",
    "Validate the request through known contacts and follow policy before paying"
   ],
   "correct": [
    3
   ],
   "explanation": "A suspicious invoice should be verified through known contacts before payment.",
   "image": null,
   "set": 5
  },
  {
   "id": "p151",
   "module": 8,
   "type": "single",
   "question": "In Linux, the principle behind 'superuser' privilege is best described as:",
   "options": [
    "Root is limited to installing packages but cannot change configuration",
    "All users share identical permissions by default",
    "A root user has unrestricted control and can modify any aspect of the system",
    "Only network packets, not files, can be modified by root"
   ],
   "correct": [
    2
   ],
   "explanation": "root has unlimited control over a Linux system.",
   "image": null,
   "set": 5
  },
  {
   "id": "p211",
   "module": 1,
   "type": "single",
   "question": "In the Threat Landscape activity, Packet Tracer's email client changes lure delivery because:",
   "options": [
    "Active/hot links are not supported; victims must copy-paste the URL",
    "Only UDP traffic is blocked",
    "DNS cannot resolve pix.example.com",
    "The email client cannot send messages"
   ],
   "correct": [
    0
   ],
   "explanation": "In the lab, links are not clickable, so the victim must copy the URL.",
   "image": null,
   "set": 5
  },
  {
   "id": "p214",
   "module": 19,
   "type": "single",
   "question": "If a system uses systemd-resolved, what is the lab's recommended sequence to flush cache and restart?",
   "options": [
    "systemd-resolve --flush-caches, then sudo systemctl restart systemd-resolved.service",
    "sudo killall -HUP mDNSResponder",
    "sudo systemctl restart nginx",
    "ipconfig /flushdns"
   ],
   "correct": [
    0
   ],
   "explanation": "The cache is flushed first, and then the systemd-resolved service is restarted.",
   "image": null,
   "set": 5
  },
  {
   "id": "p217",
   "module": 4,
   "type": "single",
   "question": "If you observe many unusually long DNS queries, which technique becomes a prime hypothesis?",
   "options": [
    "RDP brute force",
    "ARP cache poisoning only",
    "DNS tunneling (encoded data in query labels)",
    "Power brownout"
   ],
   "correct": [
    2
   ],
   "explanation": "Encoded data in query labels makes DNS queries unusually long.",
   "image": null,
   "set": 5
  },
  {
   "id": "p275",
   "module": 4,
   "type": "single",
   "question": "Passive vs active ARP poisoning differs mainly by whether the attacker:",
   "options": [
    "Targets only IPv6",
    "Works only over Wi-Fi",
    "Uses UDP vs TCP",
    "Only eavesdrops vs modifies/injects data in transit"
   ],
   "correct": [
    3
   ],
   "explanation": "Passive ARP poisoning only listens. Active ARP poisoning changes the traffic.",
   "image": null,
   "set": 5
  },
  {
   "id": "p279",
   "module": 4,
   "type": "single",
   "question": "In ARP cache poisoning, the attacker's core goal is to associate their MAC with:",
   "options": [
    "Victim loopback IP",
    "DNS root server IP",
    "UPS feed identifier",
    "The default gateway's IP in victims' ARP caches"
   ],
   "correct": [
    3
   ],
   "explanation": "If the attacker's MAC is linked to the gateway IP, traffic goes through the attacker.",
   "image": null,
   "set": 5
  },
  {
   "id": "p286",
   "module": 12,
   "type": "single",
   "question": "RFID asset tags can be advantageous over barcodes primarily because RFID:",
   "options": [
    "Only works when the tag is openly displayed and scanned manually",
    "Provides end-to-end encryption of all network traffic",
    "Does not require line-of-sight and can read multiple tags simultaneously, even if not visible",
    "Cannot be detected by attackers under any circumstances"
   ],
   "correct": [
    2
   ],
   "explanation": "RFID tags can be read without line of sight and many at a time.",
   "image": null,
   "set": 5
  },
  {
   "id": "p293",
   "module": 13,
   "type": "single",
   "question": "Which example is a LOGICAL access control rather than a physical one?",
   "options": [
    "Access control lists (ACLs) that define allowed network traffic",
    "Mantrap entry system",
    "Guards",
    "Fences"
   ],
   "correct": [
    0
   ],
   "explanation": "ACLs are logical controls. Guards, fences, and mantraps are physical.",
   "image": null,
   "set": 5
  },
  {
   "id": "p296",
   "module": 2,
   "type": "single",
   "question": "The 'attack surface' of an organization is best described as:",
   "options": [
    "A VLAN tag",
    "The sum of assets and exposure points that threat actors could target",
    "A checksum algorithm",
    "A physical fence height requirement"
   ],
   "correct": [
    1
   ],
   "explanation": "The attack surface is the sum of all points that an attacker can target.",
   "image": null,
   "set": 5
  },
  {
   "id": "p300",
   "module": 14,
   "type": "single",
   "question": "Which commands are explicitly recommended to inspect ACL config in the activity?",
   "options": [
    "show run and show access-lists",
    "Get-Alias dir",
    "dir and cd",
    "systemctl status"
   ],
   "correct": [
    0
   ],
   "explanation": "show run and show access-lists display the ACL configuration.",
   "image": null,
   "set": 5
  },
  {
   "id": "p311",
   "module": 14,
   "type": "single",
   "question": "Which is not a primary purpose of ACLs?",
   "options": [
    "Provide basic security by filtering",
    "Guarantee confidentiality of application payloads without encryption",
    "Limit traffic to increase performance",
    "Provide traffic flow control"
   ],
   "correct": [
    1
   ],
   "explanation": "ACLs filter traffic, but they do not encrypt it.",
   "image": null,
   "set": 5
  },
  {
   "id": "p316",
   "module": 4,
   "type": "single",
   "question": "Turning off ICMP echo/echo-reply reduces ping sweeps but:",
   "options": [
    "Increases throughput by 50%",
    "Reduces available network diagnostic data",
    "Breaks TLS handshakes",
    "Disables DNS recursion"
   ],
   "correct": [
    1
   ],
   "explanation": "Without ICMP echo, administrators also lose a useful diagnostic tool.",
   "image": null,
   "set": 5
  },
  {
   "id": "p333",
   "module": 1,
   "type": "single",
   "question": "Which pairing correctly matches the targeting specificity of phishing variants in the lab?",
   "options": [
    "Phishing = targeted; Spear phishing = broad; Whaling = random",
    "Phishing = internal; Spear phishing = external; Whaling = offline only",
    "Phishing = broad; Spear phishing = targeted; Whaling = high-profile target",
    "Phishing = phone only; Spear phishing = email only; Whaling = DNS only"
   ],
   "correct": [
    2
   ],
   "explanation": "Phishing is broad, spear phishing targets a person, and whaling targets executives.",
   "image": null,
   "set": 5
  },
  {
   "id": "p344",
   "module": 4,
   "type": "single",
   "question": "To detect/stop DNS tunneling, defenders should focus on blocking/monitoring:",
   "options": [
    "Outbound DNS communications from infected hosts",
    "Inbound HTTP only",
    "USB traffic captures",
    "Local ARP broadcasts"
   ],
   "correct": [
    0
   ],
   "explanation": "DNS tunneling uses outbound DNS queries from infected hosts.",
   "image": null,
   "set": 5
  },
  {
   "id": "p1",
   "module": null,
   "type": "single",
   "question": "What is a zero-day vulnerability?",
   "options": [
    "A security flaw that has been known and patched for a long time",
    "A publicly disclosed vulnerability with a readily available fix",
    "A newly discovered security flaw with no fix available yet",
    "A minor glitch that only affects non-critical systems"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p6",
   "module": null,
   "type": "single",
   "question": "What is a honeypot in cybersecurity?",
   "options": [
    "A decoy system designed to lure attackers and analyze their methods",
    "A high-performance server for balancing traffic loads",
    "A device to physically lock a computer",
    "A cryptographic protocol for email encryption"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p11",
   "module": null,
   "type": "single",
   "question": "Which of the following best describes a Man-in-the-Middle (MitM) attack?",
   "options": [
    "A firewall setting that blocks all inbound traffic",
    "Intercepting and potentially altering communications between two endpoints",
    "Sending mass phishing emails to entire departments",
    "A hardware-level encryption method for local data"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p16",
   "module": null,
   "type": "single",
   "question": "Why is zero trust architecture considered more secure than traditional perimeter-based models?",
   "options": [
    "It assumes that every internal entity is automatically trusted",
    "It focuses only on physical security, ignoring networks",
    "It requires each user/device to be continuously authenticated and validated",
    "It removes the need for any encryption or firewalls"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p21",
   "module": null,
   "type": "single",
   "question": "How does AI bias affect cybersecurity tools?",
   "options": [
    "It eliminates the need for firewall rules",
    "It ensures all anomalies are detected equally",
    "It can cause machine learning models to make flawed or partial decisions",
    "It improves threat detection without error"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p28",
   "module": null,
   "type": "single",
   "question": "How do deepfake audio calls threaten businesses?",
   "options": [
    "They reduce phone call quality",
    "Attackers can mimic executives’ voices to authorize financial transactions",
    "They always alert the phone carrier, prompting an automatic block",
    "Basic spam filters easily detect them"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p33",
   "module": null,
   "type": "single",
   "question": "What is the future risk of passwordless authentication if not implemented securely?",
   "options": [
    "Users will no longer need multi-factor authentication",
    "Traditional credentials will become more robust",
    "Biometric data or tokens could be stolen or spoofed, undermining security",
    "Systems will revert to single sign-on by default"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p38",
   "module": null,
   "type": "single",
   "question": "What does “scareware” aim to do?",
   "options": [
    "Encrypt data stealthily for espionage",
    "Trick users into installing fake security software through frightening pop-ups",
    "Automatically block all malicious traffic at the perimeter",
    "Provide legitimate warnings about real vulnerabilities"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p43",
   "module": null,
   "type": "single",
   "question": "What is Cross-Site Request Forgery (CSRF)?",
   "options": [
    "A network security tool",
    "A vulnerability that tricks users into performing unwanted actions",
    "A secure way to validate user input",
    "A web encryption standard"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p48",
   "module": null,
   "type": "single",
   "question": "What is a Virtual Private Network (VPN) used for?",
   "options": [
    "Storing backup files in the cloud",
    "Encrypting internet traffic to provide a secure connection",
    "Speeding up cloud computing processes",
    "Replacing traditional antivirus software"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p53",
   "module": null,
   "type": "single",
   "question": "What is an advanced persistent threat (APT)?",
   "options": [
    "A small-scale phishing attempt",
    "A type of antivirus software",
    "A standard firewall configuration",
    "A prolonged and targeted cyberattack designed for espionage or sabotage"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p59",
   "module": null,
   "type": "single",
   "question": "What is the goal of a scareware attack?",
   "options": [
    "To physically break into a data center",
    "To trick users into installing fake security software",
    "To delete files from the victim’s computer",
    "To gain unauthorized access to a corporate network"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p64",
   "module": null,
   "type": "single",
   "question": "What is tailgating in cybersecurity?",
   "options": [
    "Gaining unauthorized access by following someone into a secure location",
    "Injecting malicious code into web applications",
    "Overloading a server with excessive requests",
    "Spying on digital communications"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p70",
   "module": null,
   "type": "single",
   "question": "What is the best way to secure a public Wi-Fi connection?",
   "options": [
    "Use a VPN to encrypt internet traffic",
    "Disable two-factor authentication",
    "Rely on a password-protected Wi-Fi connection only",
    "Avoid using antivirus software"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p76",
   "module": null,
   "type": "single",
   "question": "What is encryption at rest in database security?",
   "options": [
    "A way to prevent duplicate records in a database",
    "A method of accelerating SQL queries",
    "Encrypting stored data to protect it from unauthorized access",
    "A technique used to archive old data"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p153",
   "module": null,
   "type": "single",
   "question": "What is network segmentation?",
   "options": [
    "A security feature that blocks IP addresses",
    "Dividing a network into smaller parts to improve security and efficiency",
    "Storing backup configurations in multiple locations",
    "A method to hide the network SSID"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p158",
   "module": null,
   "type": "single",
   "question": "What is ISO/IEC 27001?",
   "options": [
    "An international standard for information security management systems",
    "A tool for optimizing cloud database queries",
    "A framework for increasing network speeds",
    "A software update for firewalls"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p163",
   "module": null,
   "type": "single",
   "question": "What is business continuity planning (BCP) in cybersecurity?",
   "options": [
    "Developing strategies to keep operations running during cyber incidents",
    "A backup plan for storing unused data",
    "A method for speeding up mobile devices",
    "A process for managing firewall logs"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p168",
   "module": null,
   "type": "single",
   "question": "What is the first step in incident response?",
   "options": [
    "Identifying the nature and scope of the security incident",
    "Running an antivirus scan",
    "Blocking all external network traffic",
    "Deleting all affected system files"
   ],
   "correct": [
    0
   ],
   "explanation": "This is the best option in the list. In the NIST life cycle, the first phase is Preparation.",
   "image": null,
   "set": 6
  },
  {
   "id": "p173",
   "module": null,
   "type": "single",
   "question": "What is biometric authentication?",
   "options": [
    "Using fingerprint, facial recognition, or iris scanning for authentication",
    "Encrypting login credentials",
    "A security feature that prevents unauthorized logins",
    "A tool for organizing business contacts"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p178",
   "module": null,
   "type": "single",
   "question": "What is cyber threat hunting?",
   "options": [
    "Proactively searching for threats before they cause damage",
    "A method for improving voice recognition software",
    "A setting that prevents accidental file deletion",
    "A security feature that optimizes cloud storage"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p183",
   "module": null,
   "type": "single",
   "question": "What is industrial cybersecurity?",
   "options": [
    "A firewall setting for corporate networks",
    "The protection of critical infrastructure and industrial control systems (ICS)",
    "A type of cloud storage encryption",
    "A technique for managing mobile security"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p188",
   "module": null,
   "type": "single",
   "question": "What is the Computer Fraud and Abuse Act (CFAA)?",
   "options": [
    "A policy for limiting internet access in workplaces",
    "A standard for wireless network security",
    "A U.S. law that criminalizes unauthorized access to computer systems",
    "A regulation for managing IoT security"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm0",
   "module": null,
   "type": "single",
   "question": "What are the three core principles of information security?",
   "options": [
    "Authentication, Integrity, Confidentiality",
    "Availability, Integrity, Confidentiality",
    "Compliance, Protection, Detection",
    "Accountability, Encryption, Authentication"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm5",
   "module": null,
   "type": "single",
   "question": "Which of the following is NOT an access control measure?",
   "options": [
    "Passwords",
    "Security badges",
    "Fingerprint scanners",
    "Firewalls"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm10",
   "module": null,
   "type": "single",
   "question": "What are the three main categories of cybersecurity?",
   "options": [
    "Prevention, Detection, Response",
    "Backup, Restoration, Risk",
    "Assessment, Application, Defense",
    "Encryption, Authentication, Authorization"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm15",
   "module": null,
   "type": "single",
   "question": "How can phishing attacks be mitigated?",
   "options": [
    "Providing employee training.",
    "Using encryption protocols.",
    "Disabling firewalls.",
    "Disabling password policies."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm20",
   "module": null,
   "type": "single",
   "question": "What is an ICMP flood?",
   "options": [
    "A DDoS attack that sends echo requests.",
    "A phishing scam.",
    "An attack targeting routers.",
    "A malware attack."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm25",
   "module": null,
   "type": "single",
   "question": "What does the term “Pingback DDoS” refer to?",
   "options": [
    "DNS manipulation",
    "Reflection-based attacks using Wordpress.",
    "IP address spoofing",
    "SQL injection"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm30",
   "module": null,
   "type": "single",
   "question": "What is the role of a Data Loss Prevention (DLP) system?",
   "options": [
    "Monitor system performance.",
    "Encrypt SQL queries.",
    "Prevent unauthorized data loss.",
    "Detect malware in backups."
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm36",
   "module": null,
   "type": "single",
   "question": "What is the role of a firewall during a DDoS attack?",
   "options": [
    "Monitor DNS traffic.",
    "Block unauthorized access.",
    "Disable network encryption.",
    "Capture user passwords."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm41",
   "module": null,
   "type": "single",
   "question": "What is the purpose of encryption keys?",
   "options": [
    "Increase server bandwidth",
    "Enable access to encrypted data",
    "Speed up database queries",
    "Enhance data compression"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm47",
   "module": null,
   "type": "single",
   "question": "Which tool helps analyze network traffic?",
   "options": [
    "Firewall",
    "Wireshark",
    "VPN",
    "Antivirus"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm59",
   "module": null,
   "type": "single",
   "question": "Which security protocol replaced WEP?",
   "options": [
    "WPA",
    "RSA",
    "WPA2",
    "AES"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm72",
   "module": null,
   "type": "single",
   "question": "Which businesses are most vulnerable to DDoS attacks?",
   "options": [
    "Manufacturing plants",
    "Financial institutions",
    "Local restaurants",
    "Farms"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "pm81",
   "module": null,
   "type": "single",
   "question": "What does WPA stand for?",
   "options": [
    "Wireless Protected Access",
    "Web Page Access",
    "Wi-Fi Protected Area",
    "Wireless Protocol Agreement"
   ],
   "correct": [
    0
   ],
   "explanation": "WPA stands for Wi-Fi Protected Access. This is the closest option.",
   "image": null,
   "set": 6
  },
  {
   "id": "pm92",
   "module": null,
   "type": "single",
   "question": "Data confidentiality (in network security services) specifically helps to:",
   "options": [
    "Lock all data from even legitimate users",
    "Guarantee no software bugs occur",
    "Protect data from being accessed or read by unauthorized entities",
    "Convert all text to random symbols with no decryption"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 6
  },
  {
   "id": "p2",
   "module": null,
   "type": "single",
   "question": "Which statement best describes an advanced persistent threat (APT)?",
   "options": [
    "A small-scale phishing attempt",
    "A short brute-force attack lasting a few minutes",
    "A long-term, targeted cyberattack focused on espionage or sabotage",
    "A random virus infection quickly removed by antivirus software"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p7",
   "module": null,
   "type": "single",
   "question": "Which of the following best describes session hijacking?",
   "options": [
    "Gaining unauthorized control of an active user session with a service",
    "Encrypting user credentials at the database level",
    "Locking an operating system at boot time",
    "Monitoring corporate email for potential insider threats"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p12",
   "module": null,
   "type": "single",
   "question": "How can a MITM attack be prevented effectively?",
   "options": [
    "By using outdated encryption ciphers",
    "By blocking all user authentications",
    "By enforcing HTTPS/SSL and using VPNs",
    "By disabling antivirus scans for speed"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p17",
   "module": null,
   "type": "single",
   "question": "What is a watering hole attack?",
   "options": [
    "Infecting websites frequently visited by the target group to deliver malware",
    "Sending spear phishing emails to CFOs only",
    "Forcing a user to reveal login credentials over the phone",
    "Physically locking down server racks"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p22",
   "module": null,
   "type": "single",
   "question": "What is a rootkit’s primary threat to security?",
   "options": [
    "It only acts temporarily, then automatically uninstalls",
    "It remains deeply hidden within the system, allowing persistent control",
    "It consumes all CPU resources to create obvious slowdowns",
    "It typically asks for a one-time ransom payment"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p29",
   "module": null,
   "type": "single",
   "question": "What is cloud ransomware?",
   "options": [
    "A legitimate method for backing up data to the cloud automatically",
    "Encrypting cloud-stored data and demanding ransom for decryption",
    "A technique that accelerates data retrieval from cloud servers",
    "A secure protocol for compressing large data sets"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p34",
   "module": null,
   "type": "single",
   "question": "Which scenario exemplifies an insider threat in cloud security?",
   "options": [
    "An external hacker brute-forcing admin credentials",
    "A rogue employee misusing privileged access to exfiltrate data",
    "A random glitch in the cloud provider’s availability zone",
    "A developer inadvertently leaving debug code in an app"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p39",
   "module": null,
   "type": "single",
   "question": "How does a watering hole attack differ from spear phishing?",
   "options": [
    "Watering hole targets a specific site or service the group often visits, while spear phishing targets individuals directly via email",
    "Watering hole focuses on phone calls, while spear phishing uses chat apps",
    "Spear phishing is purely offline, while watering hole is purely online",
    "They are essentially the same technique with different names"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p44",
   "module": null,
   "type": "single",
   "question": "What is the most common security threat to mobile devices?",
   "options": [
    "Slow internet connection",
    "Malware such as spyware, ransomware, and trojans",
    "Poor screen resolution",
    "Low battery life"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p49",
   "module": null,
   "type": "single",
   "question": "Why is multi-factor authentication (MFA) important for network security?",
   "options": [
    "It adds an extra layer of protection by requiring multiple authentication factors",
    "It automatically encrypts all network traffic",
    "It speeds up network response times",
    "It reduces the need for passwords"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p54",
   "module": null,
   "type": "single",
   "question": "What is a Trojan horse?",
   "options": [
    "A virus that replicates itself",
    "A worm that spreads through email",
    "A software that encrypts data for ransom",
    "A program disguised as legitimate software but performs malicious actions"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p60",
   "module": null,
   "type": "single",
   "question": "What is a Business Email Compromise (BEC) attack primarily aimed at?",
   "options": [
    "Stealing money by impersonating executives",
    "Shutting down a company’s website",
    "Gaining administrative control over a database",
    "Injecting malicious code into mobile apps"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p65",
   "module": null,
   "type": "single",
   "question": "What is data sovereignty?",
   "options": [
    "A process that removes duplicate records",
    "A technique for improving cloud security",
    "A method for archiving old database records",
    "The concept that data is subject to the laws of the country where it is stored"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p72",
   "module": null,
   "type": "single",
   "question": "How does mobile device management (MDM) software improve security?",
   "options": [
    "It deletes all user data on every restart",
    "It blocks all internet traffic on a device",
    "It improves the resolution on mobile displays",
    "It allows IT administrators to enforce security policies, monitor devices, and restrict app usage"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p77",
   "module": null,
   "type": "single",
   "question": "What is the primary goal of an attacker performing a social engineering attack?",
   "options": [
    "To damage computer hardware",
    "To manipulate people into revealing confidential information",
    "To analyze website performance",
    "To test the strength of encryption"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p154",
   "module": null,
   "type": "single",
   "question": "What is intrusion prevention system (IPS)?",
   "options": [
    "A system that actively blocks or prevents identified threats",
    "A protocol for secure wireless communication",
    "A system that only detects but does not block threats",
    "A method for creating network backups"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p159",
   "module": null,
   "type": "single",
   "question": "What is Cybersecurity Maturity Model Certification (CMMC)?",
   "options": [
    "A security framework designed for U.S. Department of Defense contractors",
    "A system for encrypting personal emails",
    "A network configuration setting",
    "A method for improving cloud storage performance"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p164",
   "module": null,
   "type": "single",
   "question": "What is cyber insurance?",
   "options": [
    "A tool for automatically updating security patches",
    "A policy that provides financial protection against cyber incidents",
    "A legal requirement for cloud service providers",
    "A feature that encrypts all mobile communications"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p169",
   "module": null,
   "type": "single",
   "question": "What is the purpose of log analysis in cybersecurity?",
   "options": [
    "To review system logs for evidence of unauthorized activity",
    "To improve system boot time",
    "To manage firewall settings automatically",
    "To speed up data retrieval processes"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p174",
   "module": null,
   "type": "single",
   "question": "What is single sign-on (SSO)?",
   "options": [
    "A system that allows users to log in once and access multiple applications",
    "A method for encrypting online transactions",
    "A feature that speeds up web browsing",
    "A tool for managing multiple cloud accounts"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p179",
   "module": null,
   "type": "single",
   "question": "What is the goal of cybersecurity awareness training?",
   "options": [
    "Educating employees on recognizing and preventing cyber threats",
    "Increasing IT service costs",
    "Replacing employees with automated systems",
    "Speeding up software development"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p184",
   "module": null,
   "type": "single",
   "question": "What is a SCADA system?",
   "options": [
    "A security tool for social media monitoring",
    "A strategy for optimizing network traffic",
    "A type of industrial control system used to monitor and manage critical processes",
    "A technique for reducing cyber threats in cloud computing"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p189",
   "module": null,
   "type": "single",
   "question": "What is the EU NIS Directive?",
   "options": [
    "A guideline for encrypting mobile data",
    "A policy for managing social media access",
    "A regulation aimed at improving cybersecurity for critical infrastructure in the European Union",
    "A tool for securing IoT devices"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm1",
   "module": null,
   "type": "single",
   "question": "How does encryption contribute to information security?",
   "options": [
    "It transforms data into unreadable format.",
    "It limits access to information.",
    "It detects unauthorized access attempts.",
    "It removes malware from data."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm6",
   "module": null,
   "type": "single",
   "question": "What is the primary goal of encryption?",
   "options": [
    "Protect data from unauthorized access.",
    "Improve database performance.",
    "Detect data corruption.",
    "Manage network traffic."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm11",
   "module": null,
   "type": "single",
   "question": "What is the goal of risk analysis in cybersecurity?",
   "options": [
    "To create firewalls",
    "To identify potential security gaps.",
    "To test new software.",
    "To install antivirus programs."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm16",
   "module": null,
   "type": "single",
   "question": "What is the key difference between a virus and a Trojan horse?",
   "options": [
    "Trojans disguise themselves as legitimate software.",
    "Viruses only affect mobile devices.",
    "Trojans spread automatically.",
    "Viruses need user permissions to run."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm21",
   "module": null,
   "type": "single",
   "question": "What makes SYN flood attacks dangerous?",
   "options": [
    "They exhaust server resources.",
    "They encrypt communication channels.",
    "They rely on email phishing.",
    "They disable antivirus programs."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm26",
   "module": null,
   "type": "single",
   "question": "What is a DNS flood attack?",
   "options": [
    "An attack on encrypted traffic.",
    "A flood of DNS requests.",
    "An injection of DNS records.",
    "An unauthorized data access."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm31",
   "module": null,
   "type": "single",
   "question": "What is the main risk of poor access control?",
   "options": [
    "Unauthorized data access.",
    "High hardware costs.",
    "Reduced system speed.",
    "Data replication issues."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm37",
   "module": null,
   "type": "single",
   "question": "What is the common motivation behind DDoS attacks?",
   "options": [
    "To conduct network analysis.",
    "To disrupt services and damage reputation.",
    "To install malware.",
    "To block antivirus updates."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm42",
   "module": null,
   "type": "single",
   "question": "Which protocol is vulnerable to DNS reflection attacks?",
   "options": [
    "FTP",
    "UDP",
    "TCP",
    "SMTP"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm50",
   "module": null,
   "type": "single",
   "question": "Which security risk arises from excessive user privileges?",
   "options": [
    "Faster server response",
    "Increased encryption levels",
    "Unauthorized actions",
    "Improved query performance"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm62",
   "module": null,
   "type": "single",
   "question": "What is the purpose of WPA?",
   "options": [
    "Monitor VPN traffic",
    "Protect Wi-Fi networks",
    "Block DDoS attacks",
    "Encrypt SQL databases"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm73",
   "module": null,
   "type": "single",
   "question": "What is HTTPS used for?",
   "options": [
    "Disable firewalls",
    "Encrypt web traffic",
    "Optimize network speed",
    "Block spam"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm88",
   "module": null,
   "type": "single",
   "question": "How is \"official secret\" described under Kazakhstani law?",
   "options": [
    "Info that has no relevance to the state but is private for corporations",
    "Info of a more restricted nature than state secrets, with no penalty if revealed",
    "Data that may be included in the state secret category, where disclosure may harm national interests",
    "Only the names of government employees"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "pm33a",
   "module": null,
   "type": "single",
   "question": "What is the purpose of a vulnerability scanner?",
   "options": [
    "Identify potential security weaknesses.",
    "Encrypt all user data.",
    "Disable unauthorized devices.",
    "Monitor network speed."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 7
  },
  {
   "id": "p3",
   "module": null,
   "type": "single",
   "question": "What is an exploit kit?",
   "options": [
    "A software framework that automates exploitation of known vulnerabilities",
    "A backup solution for encrypted data",
    "A government-issued cybersecurity regulation",
    "A harmless diagnostic tool used by developers"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p8",
   "module": null,
   "type": "single",
   "question": "What is an amplification attack in DDoS?",
   "options": [
    "Sending direct small requests that yield small responses",
    "Generating large responses from small requests to overload the target",
    "Using a single compromised system to overwhelm a server",
    "Searching for slow network links to reduce overall traffic"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p13",
   "module": null,
   "type": "single",
   "question": "What is adversarial AI?",
   "options": [
    "AI used only for benign cybersecurity training",
    "The use of AI to create or modify data in ways that deceive machine learning models",
    "A marketing method to attract advanced users",
    "A method for improving firewall throughput"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p18",
   "module": null,
   "type": "single",
   "question": "What is Business Email Compromise (BEC)?",
   "options": [
    "Disguising a malicious program as a regular OS patch",
    "Hijacking public Wi-Fi by forging credentials",
    "Impersonating executives in emails to steal money or sensitive data",
    "Sending destructive malware to irreversibly wipe a database"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p24",
   "module": null,
   "type": "single",
   "question": "What is the biggest security concern regarding deepfakes?",
   "options": [
    "Reduced internet speed due to large file sizes",
    "Ability to impersonate individuals in video or audio, enabling fraud or misinformation",
    "Locked user accounts from repeated password attempts",
    "Increased phishing emails from random addresses"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p30",
   "module": null,
   "type": "single",
   "question": "Why is quantum computing a potential threat to current cryptographic methods?",
   "options": [
    "Because it always tries to damage encryption hardware physically",
    "Quantum computers can break many traditional encryption algorithms much faster",
    "Quantum computers only serve legitimate cryptographic calculations",
    "Post-quantum algorithms are easier to hack with normal PCs"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p35",
   "module": null,
   "type": "single",
   "question": "What is the main challenge in detecting an advanced persistent threat (APT)?",
   "options": [
    "APTs always publicly announce their presence",
    "Standard antivirus typically flags them immediately",
    "APTs use stealthy, targeted methods to remain undetected for long periods",
    "They rely on wide-scale spam campaigns that raise immediate red flags"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p40",
   "module": null,
   "type": "single",
   "question": "Which of the following advanced threats does NOT rely primarily on social engineering?",
   "options": [
    "Zero-day exploit used in drive-by downloads",
    "Baiting users with a free USB containing malware",
    "Vishing an employee to reveal credentials",
    "Pretexting a finance officer to run a payment"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p45",
   "module": null,
   "type": "single",
   "question": "What is a Denial of Service (DoS) attack in cloud security?",
   "options": [
    "A technique for improving cloud computing speed",
    "A security feature that prevents data breaches",
    "A method used to encrypt cloud data",
    "An attack that floods cloud servers with excessive requests to cause downtime"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p50",
   "module": null,
   "type": "single",
   "question": "Which of the following is NOT considered an information security threat?",
   "options": [
    "Data encryption",
    "Earthquakes",
    "Phishing attacks",
    "Unauthorized access"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p55",
   "module": null,
   "type": "single",
   "question": "What is a rogue access point (AP)?",
   "options": [
    "A malicious Wi-Fi hotspot set up by an attacker to steal data",
    "A built-in security feature of modern routers",
    "A method for encrypting wireless networks",
    "A network device used to extend the range of Wi-Fi"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p61",
   "module": null,
   "type": "single",
   "question": "What does compliance in information security mean?",
   "options": [
    "Installing antivirus software on all devices",
    "Making security optional in an organization",
    "Following company culture only",
    "Adhering to laws, regulations, and industry standards"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p66",
   "module": null,
   "type": "single",
   "question": "How can organizations reduce the risk of social engineering attacks?",
   "options": [
    "Avoiding all online activities",
    "Relying only on antivirus software",
    "Using weak passwords for easy recall",
    "Conducting employee cybersecurity training regularly"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p73",
   "module": null,
   "type": "single",
   "question": "What is the function of a proxy server in cybersecurity?",
   "options": [
    "Acts as an intermediary for network requests and enhances security",
    "Scans computers for malware",
    "Encrypts all outgoing emails",
    "Increases network speed"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p78",
   "module": null,
   "type": "single",
   "question": "Which of the following is an example of pretexting?",
   "options": [
    "An attacker pretending to be a tech support representative to gain login credentials",
    "An automated SQL injection attack",
    "A hacker scanning open ports on a server",
    "Using a brute-force tool on passwords"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p155",
   "module": null,
   "type": "single",
   "question": "What is endpoint security?",
   "options": [
    "Measures taken to secure individual devices like laptops and smartphones",
    "A type of security compliance regulation",
    "An encryption algorithm for Wi-Fi traffic",
    "A technique for improving cloud service performance"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p160",
   "module": null,
   "type": "single",
   "question": "What is cyber risk management?",
   "options": [
    "A process for scanning hardware for vulnerabilities",
    "The process of identifying, assessing, and mitigating cybersecurity risks",
    "A setting that prevents accidental file deletion",
    "A system for automatically encrypting mobile data"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p165",
   "module": null,
   "type": "single",
   "question": "What is incident response?",
   "options": [
    "A security measure that blocks all internet traffic",
    "A firewall configuration setting",
    "The process of detecting, investigating, and recovering from security incidents",
    "A technique used to speed up network performance"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p170",
   "module": null,
   "type": "single",
   "question": "What is identity and access management (IAM)?",
   "options": [
    "A network encryption protocol",
    "A framework for ensuring only authorized users can access systems",
    "A tool for storing password lists",
    "A type of biometric authentication"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p175",
   "module": null,
   "type": "single",
   "question": "What is artificial intelligence (AI) in cybersecurity?",
   "options": [
    "The use of machine learning to detect and prevent cyber threats",
    "A method for organizing security policies",
    "A tool for storing password lists",
    "A way to increase website traffic"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p180",
   "module": null,
   "type": "single",
   "question": "What is a phishing simulation?",
   "options": [
    "A training exercise where employees are tested on their ability to detect phishing attacks",
    "A security patch for email servers",
    "A tool for monitoring email traffic",
    "A way to optimize email communication"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p185",
   "module": null,
   "type": "single",
   "question": "What is HIPAA in cybersecurity?",
   "options": [
    "A security framework for IoT devices",
    "A standard for online banking security",
    "A U.S. law that protects healthcare data and ensures patient privacy",
    "A government policy for public Wi-Fi security"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p190",
   "module": null,
   "type": "single",
   "question": "What is FISMA (Federal Information Security Management Act)?",
   "options": [
    "A U.S. law that establishes security requirements for government agencies",
    "A standard for online banking security",
    "A framework for social engineering prevention",
    "A policy for securing Wi-Fi hotspots"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm2",
   "module": null,
   "type": "single",
   "question": "What does information integrity ensure?",
   "options": [
    "Data is accurate and unchanged.",
    "Unauthorized access is prevented.",
    "Data is encrypted for storage.",
    "Information is only available during business hours."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm7",
   "module": null,
   "type": "single",
   "question": "What is an information security policy?",
   "options": [
    "A document outlining security rules.",
    "Guidelines to ensure system availability.",
    "Procedures for malware detection.",
    "A backup strategy for data loss."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm12",
   "module": null,
   "type": "single",
   "question": "What is the purpose of an Intrusion Detection System (IDS)?",
   "options": [
    "Detect and alert on suspicious activities.",
    "Block unauthorized traffic.",
    "Monitor employee emails.",
    "Perform system backups."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm17",
   "module": null,
   "type": "single",
   "question": "Which attack overwhelms a system with traffic?",
   "options": [
    "Keylogger attack",
    "DDoS attack.",
    "Ransomware attack.",
    "Phishing attack."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm22",
   "module": null,
   "type": "single",
   "question": "What method helps mitigate SYN flood attacks?",
   "options": [
    "MAC filtering",
    "SYN cookies.",
    "IP spoofing",
    "DDoS reflection"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm27",
   "module": null,
   "type": "single",
   "question": "What is the main advantage of WPA3 over WPA2?",
   "options": [
    "Faster network speed",
    "Improved encryption and security.",
    "Reduced network interference",
    "Easier password recovery"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm32",
   "module": null,
   "type": "single",
   "question": "How can organizations detect unauthorized access attempts?",
   "options": [
    "Using traffic logs.",
    "Increasing encryption levels.",
    "Disabling VPN access.",
    "Monitoring network speed."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm38",
   "module": null,
   "type": "single",
   "question": "What is an example of a threat detected via network analysis?",
   "options": [
    "Abnormal port usage.",
    "Software update.",
    "Reduced data speed.",
    "Server restarts."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm43",
   "module": null,
   "type": "single",
   "question": "What is an HTTPS flood?",
   "options": [
    "A malware injection",
    "An attack on encrypted traffic",
    "An advanced VPN attack",
    "A method of encryption"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm51",
   "module": null,
   "type": "single",
   "question": "What is phishing?",
   "options": [
    "Encrypting network packets",
    "Sending malicious traffic to a website",
    "Tricking users into giving personal information",
    "Detecting unauthorized access attempts"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm63",
   "module": null,
   "type": "single",
   "question": "What helps prevent SQL injection attacks?",
   "options": [
    "Input validation and sanitization",
    "MAC filtering",
    "Using firewalls",
    "VPN services"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm75",
   "module": null,
   "type": "single",
   "question": "What is the main purpose of forensic analysis in cybersecurity?",
   "options": [
    "Automate system updates",
    "Encrypt network logs",
    "Identify software vulnerabilities",
    "Reconstruct events from a security breach"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm89",
   "module": null,
   "type": "single",
   "question": "Which sublevels does the system of state secret protection typically involve?",
   "options": [
    "Only physical locks on data centers",
    "Bodies for the protection of secrets, means and methods used, plus a set of activities carried out",
    "A single official who decides everything",
    "Replacing all hardware every year"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "pm33c",
   "module": null,
   "type": "single",
   "question": "What is a common security risk with open database backups?",
   "options": [
    "Data theft.",
    "Faster data restoration.",
    "Improved encryption.",
    "Automated software updates."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 8
  },
  {
   "id": "p4",
   "module": null,
   "type": "single",
   "question": "What is a logic bomb?",
   "options": [
    "A legitimate software patch that fixes vulnerabilities automatically",
    "A malicious program that activates harmful code under specific conditions",
    "A benign script for debugging enterprise systems",
    "A network-based encryption protocol for databases"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p9",
   "module": null,
   "type": "single",
   "question": "How does ARP spoofing compromise a network?",
   "options": [
    "By deleting DNS records en masse",
    "By redirecting LAN traffic to the attacker’s machine with forged ARP messages",
    "By physically damaging routers and switches",
    "By scanning for open ports on a gateway"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p14",
   "module": null,
   "type": "single",
   "question": "How does deepfake technology pose a cybersecurity risk?",
   "options": [
    "It speeds up the login process for employees",
    "It creates realistic synthetic media for misinformation or fraud",
    "It eliminates phishing threats entirely",
    "It is only used for personal entertainment"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p19",
   "module": null,
   "type": "single",
   "question": "How do cybercriminals utilize typosquatting?",
   "options": [
    "Registering misspelled domains to trick users into visiting malicious sites",
    "Guessing random IP addresses until they find a server",
    "Sending repeated DoS packets to saturate a network",
    "Hacking social media accounts for brand impersonation"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p26",
   "module": null,
   "type": "single",
   "question": "Why are advanced persistent threats (APTs) so difficult to detect?",
   "options": [
    "They always cause immediate large-scale damage, making them obvious",
    "They rely on quick, noisy attacks that raise alarms",
    "They act stealthily over an extended period, evading typical antivirus and monitoring",
    "They only target unpatched software, so updating OS solves the issue instantly"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p31",
   "module": null,
   "type": "single",
   "question": "Which of the following is an example of AI-driven threat detection?",
   "options": [
    "Using a standard antivirus database that updates once a month",
    "Manually reviewing log files for suspicious IP addresses",
    "Machine learning systems analyzing large data sets to spot anomalies or attacks",
    "Switching Wi-Fi channels to reduce interference"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p36",
   "module": null,
   "type": "single",
   "question": "Why can insider threats be more damaging than external hacks?",
   "options": [
    "Insiders often lack any system access",
    "Insiders already have legitimate credentials and knowledge of internal processes",
    "Insiders are only low-level employees with minimal privileges",
    "External hackers typically have more advanced tools"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p41",
   "module": null,
   "type": "single",
   "question": "What is the main responsibility of a network administrator?",
   "options": [
    "Monitoring user activity on social media",
    "Managing and maintaining the network infrastructure",
    "Developing web applications",
    "Designing database security protocols"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p46",
   "module": null,
   "type": "single",
   "question": "What is baiting in social engineering?",
   "options": [
    "Encrypting files to demand ransom",
    "Using multiple phishing emails",
    "Spoofing an official-looking email",
    "Tricking users with free items to install malware"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p51",
   "module": null,
   "type": "single",
   "question": "What is a keylogger?",
   "options": [
    "A program that tracks and records keystrokes",
    "A type of network firewall",
    "A software that removes malware",
    "A tool for encrypting user passwords"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p56",
   "module": null,
   "type": "single",
   "question": "Which type of malware encrypts files and demands payment for decryption?",
   "options": [
    "Trojan horse",
    "Ransomware",
    "Rootkit",
    "Worm"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p62",
   "module": null,
   "type": "single",
   "question": "What is an intrusion detection system (IDS)?",
   "options": [
    "A tool that detects unauthorized attempts to access a network",
    "A system that automatically updates software",
    "A type of encryption software",
    "A backup solution for protecting data"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p67",
   "module": null,
   "type": "single",
   "question": "What is the best way to protect mobile devices from cyber threats?",
   "options": [
    "Use strong passwords and enable remote wipe features",
    "Disable all security features",
    "Share passwords with friends",
    "Connect to public Wi-Fi without a VPN"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p74",
   "module": null,
   "type": "single",
   "question": "What should employees do if they suspect a social engineering attack?",
   "options": [
    "Ignore the attempt",
    "Respond to confirm their identity",
    "Click the link to see what happens",
    "Report it to the IT security team immediately"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p79",
   "module": null,
   "type": "single",
   "question": "Why is it important for organizations to comply with information security regulations?",
   "options": [
    "To improve network speed",
    "To allow employees to bypass security measures",
    "To avoid legal penalties and protect sensitive data",
    "To increase the cost of cybersecurity"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p156",
   "module": null,
   "type": "single",
   "question": "What is the role of the National Institute of Standards and Technology (NIST) in cybersecurity?",
   "options": [
    "Managing all U.S. government websites",
    "Providing internet speed optimization tools",
    "Developing standards and guidelines for improving cybersecurity",
    "Blocking unauthorized Wi-Fi connections"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p161",
   "module": null,
   "type": "single",
   "question": "What is risk assessment in cybersecurity?",
   "options": [
    "Evaluating potential threats and their impact on an organization",
    "A firewall setting to block advertisements",
    "A feature that deletes old files automatically",
    "A method for increasing network speed"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p166",
   "module": null,
   "type": "single",
   "question": "What is a security incident?",
   "options": [
    "A scheduled network maintenance activity",
    "A technique used to clear system logs",
    "A process for improving system performance",
    "Any event that compromises the confidentiality, integrity, or availability of information"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p171",
   "module": null,
   "type": "single",
   "question": "What is role-based access control (RBAC)?",
   "options": [
    "A process for removing redundant network connections",
    "A legitimate way to bypass security restrictions",
    "A security model that assigns permissions based on roles",
    "A method for increasing database query speed"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p176",
   "module": null,
   "type": "single",
   "question": "What is blockchain security?",
   "options": [
    "A method of securing transactions using decentralized cryptographic technology",
    "A technique for backing up network logs",
    "A cloud-based firewall setting",
    "A social media encryption tool"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p181",
   "module": null,
   "type": "single",
   "question": "What is security by design?",
   "options": [
    "A feature for enhancing web browsing speed",
    "A method for organizing digital files",
    "Integrating security measures during the development of software and systems",
    "A security tool for smartphones"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p186",
   "module": null,
   "type": "single",
   "question": "What is the role of cybersecurity in the retail industry?",
   "options": [
    "Managing employee time tracking systems",
    "Enhancing digital advertising security",
    "Protecting customer payment data from breaches",
    "Increasing store internet speeds"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p191",
   "module": null,
   "type": "single",
   "question": "What is the Internet of Things (IoT) in cybersecurity?",
   "options": [
    "A firewall setting for businesses",
    "A type of cloud storage encryption",
    "A network of interconnected devices that require security protection",
    "A technique for securing personal emails"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm3",
   "module": null,
   "type": "single",
   "question": "Why is availability crucial in information systems?",
   "options": [
    "It keeps systems operational when needed.",
    "It restricts access to sensitive users only.",
    "It ensures only encrypted data is transmitted.",
    "It enables automatic system updates."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm8",
   "module": null,
   "type": "single",
   "question": "Which practice enhances security in an organization?",
   "options": [
    "Disabling antivirus programs.",
    "Storing data on unprotected devices.",
    "Applying access control to critical resources.",
    "Using simple, easy-to-remember passwords."
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm13",
   "module": null,
   "type": "single",
   "question": "What does a firewall do?",
   "options": [
    "Prevents unauthorized access.",
    "Encrypts all network data.",
    "Detects malware.",
    "Blocks email traffic."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm18",
   "module": null,
   "type": "single",
   "question": "What is a botnet?",
   "options": [
    "A network of malware-infected devices.",
    "A server management system.",
    "A cybersecurity tool.",
    "A method of encryption."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm23",
   "module": null,
   "type": "single",
   "question": "What does HTTP flood target in an attack?",
   "options": [
    "Operating system vulnerabilities.",
    "Web applications.",
    "Network routers.",
    "Database servers."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm28",
   "module": null,
   "type": "single",
   "question": "What is the most secure Wi-Fi protocol available today?",
   "options": [
    "WPA2",
    "WPA3.",
    "WEP",
    "TKIP"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm34",
   "module": null,
   "type": "single",
   "question": "What is one key reason to perform regular backups?",
   "options": [
    "Increase query performance.",
    "Protect against data loss.",
    "Disable unauthorized access.",
    "Detect malware infections."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm39",
   "module": null,
   "type": "single",
   "question": "What is the purpose of role-based access control (RBAC)?",
   "options": [
    "Encrypt network traffic.",
    "Limit access based on job roles.",
    "Monitor internet speed.",
    "Reduce query time."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm44",
   "module": null,
   "type": "single",
   "question": "Which attack exploits vulnerabilities in SQL databases?",
   "options": [
    "Phishing attack",
    "SQL injection",
    "DDoS attack",
    "Keylogger attack"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm54",
   "module": null,
   "type": "single",
   "question": "What is the primary objective of incident response?",
   "options": [
    "Restore systems and mitigate damage",
    "Increase network speed",
    "Automate software updates",
    "Encrypt backup data"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm66",
   "module": null,
   "type": "single",
   "question": "Which attack method sends many GET or POST requests?",
   "options": [
    "HTTP flood",
    "Phishing",
    "SQL injection",
    "SYN flood"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm78",
   "module": null,
   "type": "single",
   "question": "What is the impact of DNS reflection attacks?",
   "options": [
    "Encrypt server data",
    "Overload the target with amplified traffic",
    "Disable antivirus software",
    "Scan for open ports"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "pm90",
   "module": null,
   "type": "single",
   "question": "What is \"authentication\" in the context of security services in computing networks?",
   "options": [
    "Letting any user in if the system is up",
    "Verifying the identity of communication partners and data source before establishing trust",
    "Only verifying the server's hardware brand",
    "A method of physically blocking a user's device"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 9
  },
  {
   "id": "p5",
   "module": null,
   "type": "single",
   "question": "Why are rootkits considered dangerous?",
   "options": [
    "They only replicate themselves but don’t do damage",
    "They lock user files and demand ransom",
    "They allow attackers to maintain hidden, persistent access at a deep OS level",
    "They merely slow down the computer without serious impact"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p10",
   "module": null,
   "type": "single",
   "question": "What is DNS spoofing (DNS poisoning)?",
   "options": [
    "A technique to encrypt DNS queries end-to-end",
    "Redirecting users to a fraudulent website by modifying DNS responses",
    "A method to block malicious IP addresses automatically",
    "Hiding server logs to prevent detection"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p15",
   "module": null,
   "type": "single",
   "question": "Which of the following is an example of quantum cryptography?",
   "options": [
    "Using classical RSA-2048 for all data transmissions",
    "Exploiting hardware tokens for multi-factor authentication",
    "Applying quantum key distribution to achieve theoretically unbreakable encryption",
    "Replacing symmetric keys with standard passphrases"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p20",
   "module": null,
   "type": "single",
   "question": "What is cryptojacking?",
   "options": [
    "A secure way to store cryptocurrency wallets",
    "Unauthorized use of someone’s device to mine cryptocurrency",
    "A standard approach to encrypting IoT device traffic",
    "The process of removing backdoors from a system"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p27",
   "module": null,
   "type": "single",
   "question": "What is the purpose of social engineering penetration testing?",
   "options": [
    "Scanning network ports with automated scripts only",
    "Testing human vulnerabilities through simulated phishing, pretexting, etc.",
    "Installing rootkits on employee laptops with permission",
    "Searching for misconfigurations in IoT devices"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p32",
   "module": null,
   "type": "single",
   "question": "How might adversarial AI be used by attackers?",
   "options": [
    "To create or modify data that fools machine learning-based security tools",
    "To simplify user password complexity for convenience",
    "To automatically block all phishing emails",
    "To always reveal the presence of rootkits"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p37",
   "module": null,
   "type": "single",
   "question": "What is a typical characteristic of zero trust architecture?",
   "options": [
    "Trust is automatically granted to all internal devices on the network",
    "A single perimeter firewall protects the entire organization",
    "Continuous verification of every user and device, no default trust",
    "Public Wi-Fi is considered safe once inside the office"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p42",
   "module": null,
   "type": "single",
   "question": "Which of these is the strongest password?",
   "options": [
    "qwerty",
    "987654321",
    "Password123",
    "MySecurePass2024"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p47",
   "module": null,
   "type": "single",
   "question": "How can organizations reduce insider threats?",
   "options": [
    "Blocking all internet access",
    "Hiring only experienced employees",
    "Using outdated security software",
    "Implementing strict access controls and monitoring user activity"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p52",
   "module": null,
   "type": "single",
   "question": "What is zero trust security model?",
   "options": [
    "A way to improve internet speed by reducing authentication steps",
    "A network configuration that allows open access to all users",
    "A model where no device or user is trusted by default, even within the network",
    "A legal requirement for financial institutions"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p57",
   "module": null,
   "type": "single",
   "question": "How does SQL injection be prevented?",
   "options": [
    "Encrypting all databases",
    "Changing passwords regularly",
    "Installing a firewall",
    "Using prepared statements and input validation"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p63",
   "module": null,
   "type": "single",
   "question": "Why should employees use company-approved cloud storage?",
   "options": [
    "To maximize personal space on your phone",
    "To allow unrestricted sharing of confidential files",
    "To ensure sensitive work data is encrypted and backed up securely",
    "To speed up file downloads"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p68",
   "module": null,
   "type": "single",
   "question": "What is spear phishing?",
   "options": [
    "A targeted attack on a specific individual or organization",
    "A phishing attack targeting a broad audience",
    "A phishing attempt using social media",
    "A type of malware injection"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p75",
   "module": null,
   "type": "single",
   "question": "Which law governs data protection in Kazakhstan?",
   "options": [
    "Cybercrime Prevention Act",
    "Digital Communications Regulation",
    "Law on Information Security",
    "Personal Data Protection Law"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p80",
   "module": null,
   "type": "single",
   "question": "What is the best way to secure a Wi-Fi network?",
   "options": [
    "Keep all ports open for easy connectivity",
    "Disable all security settings",
    "Hide the network name (SSID)",
    "Enable WPA3 encryption and use strong passwords"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p157",
   "module": null,
   "type": "single",
   "question": "What is the Payment Card Industry Data Security Standard (PCI DSS)?",
   "options": [
    "A method for encrypting business emails",
    "A setting for blocking social media sites",
    "A set of security standards for handling payment card transactions",
    "A framework for mobile app development"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p162",
   "module": null,
   "type": "single",
   "question": "What is risk mitigation?",
   "options": [
    "A way to optimize data storage",
    "A security patch for cloud servers",
    "Implementing security measures to reduce the impact of threats",
    "A process for encrypting all website traffic"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p167",
   "module": null,
   "type": "single",
   "question": "What is digital forensics?",
   "options": [
    "The investigation of cybercrimes by analyzing digital evidence",
    "A way to track website visitors",
    "A security feature in web browsers",
    "A method for encrypting user passwords"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p172",
   "module": null,
   "type": "single",
   "question": "What is least privilege access?",
   "options": [
    "Granting users only the permissions necessary to perform their jobs",
    "A method for optimizing search engine results",
    "Allowing full access to all network resources",
    "A technique for backing up sensitive files"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p177",
   "module": null,
   "type": "single",
   "question": "What is quantum cryptography?",
   "options": [
    "A security patch for mobile apps",
    "A next-generation encryption method using quantum mechanics",
    "A way to improve traditional passwords",
    "A technique for storing cloud data securely"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p182",
   "module": null,
   "type": "single",
   "question": "Why should employees use strong passwords?",
   "options": [
    "To enable automatic password resets",
    "To optimize internet bandwidth",
    "To speed up their login process",
    "To prevent unauthorized access to their accounts"
   ],
   "correct": [
    3
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p187",
   "module": null,
   "type": "single",
   "question": "What is the California Consumer Privacy Act (CCPA)?",
   "options": [
    "A law that grants California residents rights over their personal data",
    "A security patch for mobile devices",
    "A rule that encrypts email communications",
    "A method for reducing social engineering attacks"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "p192",
   "module": null,
   "type": "single",
   "question": "What is the main security risk of IoT devices?",
   "options": [
    "Limited internet speed",
    "Weak authentication and lack of regular updates",
    "High power consumption",
    "Small device size"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm4",
   "module": null,
   "type": "single",
   "question": "How does information security differ from cybersecurity?",
   "options": [
    "Cybersecurity is broader and includes management policies.",
    "Information security focuses on data, while cybersecurity deals with networks.",
    "Cybersecurity only applies to government agencies.",
    "Information security focuses only on physical security."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm9",
   "module": null,
   "type": "single",
   "question": "How does network segmentation improve security?",
   "options": [
    "Limits the spread of cyberattacks.",
    "Reduces network traffic.",
    "Prevents external access.",
    "Increases data processing speed."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm14",
   "module": null,
   "type": "single",
   "question": "What is corporate espionage?",
   "options": [
    "Unauthorized data collection by competitors.",
    "Illegal monitoring of social media accounts.",
    "Encryption of sensitive business emails.",
    "Marketing strategies targeting competitors."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm19",
   "module": null,
   "type": "single",
   "question": "What is the primary goal of a DDoS attack?",
   "options": [
    "Flood the system with traffic.",
    "Encrypt user data.",
    "Steal passwords.",
    "Disguise malware."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm24",
   "module": null,
   "type": "single",
   "question": "What is a R.U.D.Y. attack?",
   "options": [
    "A phishing scheme.",
    "A slow-rate DDoS attack.",
    "A ransomware virus.",
    "A SQL injection attack."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm29",
   "module": null,
   "type": "single",
   "question": "What does MAC filtering do?",
   "options": [
    "Encrypts network packets.",
    "Restricts access based on device MAC addresses.",
    "Detects phishing attacks.",
    "Monitors CPU usage."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm35",
   "module": null,
   "type": "single",
   "question": "What should organizations do after a database breach?",
   "options": [
    "Increase network speed.",
    "Conduct a forensic analysis.",
    "Disable all user accounts.",
    "Upgrade software licenses."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm40",
   "module": null,
   "type": "single",
   "question": "Which businesses are most susceptible to DDoS attacks?",
   "options": [
    "Online retailers and gaming companies.",
    "Agricultural companies.",
    "Real estate firms.",
    "Local grocery stores."
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm45",
   "module": null,
   "type": "single",
   "question": "What is the goal of multi-factor authentication (MFA)?",
   "options": [
    "Require multiple forms of verification",
    "Monitor unauthorized devices",
    "Disable encryption protocols",
    "Automate login processes"
   ],
   "correct": [
    0
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm56",
   "module": null,
   "type": "single",
   "question": "What does the term ‘breach analysis’ mean?",
   "options": [
    "Running software updates",
    "Investigating how a network was compromised",
    "Analyzing encrypted data",
    "Automating traffic analysis"
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm67",
   "module": null,
   "type": "single",
   "question": "What is the purpose of a security audit?",
   "options": [
    "Monitor CPU usage",
    "Automate system backups",
    "Assess compliance with security policies",
    "Increase bandwidth"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm79",
   "module": null,
   "type": "single",
   "question": "What makes IoT devices vulnerable to cyberattacks?",
   "options": [
    "They are expensive to secure.",
    "They often lack strong security protocols",
    "They block unauthorized traffic by default.",
    "They use encrypted connections."
   ],
   "correct": [
    1
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "pm91",
   "module": null,
   "type": "single",
   "question": "Access control in computing networks aims to:",
   "options": [
    "Guarantee all external parties can see internal data",
    "Provide any user with unlimited privileges",
    "Protect against unauthorized use of resources accessible via the network",
    "Speed up logins by skipping password checks"
   ],
   "correct": [
    2
   ],
   "explanation": "",
   "image": null,
   "set": 10
  },
  {
   "id": "ps1",
   "module": 15,
   "type": "single",
   "question": "What component of a modern firewall typically understands protocols that embed addresses or ports in their payload (such as SIP or FTP) and rewrites them when needed?",
   "options": [
    "An Application Layer Gateway (ALG).",
    "Unicast Reverse Path Forwarding (uRPF).",
    "The Border Gateway Protocol (BGP) decision process.",
    "An external Data Loss Prevention (DLP) appliance."
   ],
   "correct": [
    0
   ],
   "explanation": "An ALG understands SIP, FTP, and similar protocols and can rewrite the embedded addresses.",
   "image": null,
   "set": 1
  },
  {
   "id": "ps2",
   "module": 15,
   "type": "single",
   "question": "What is the main purpose of a host-based firewall on a laptop in addition to the corporate perimeter firewall?",
   "options": [
    "It protects the device on untrusted networks (e.g., hotels, cafes) where the perimeter cannot.",
    "It generates artificial traffic to confuse external attackers.",
    "It replaces the need for any network-layer firewalls in the data center.",
    "It serves as the primary DHCP server for the building's wireless."
   ],
   "correct": [
    0
   ],
   "explanation": "Outside the office, the laptop is not behind the corporate firewall.",
   "image": null,
   "set": 2
  },
  {
   "id": "ps40",
   "module": 18,
   "type": "single",
   "question": "In the OpenSSL lab, students encrypt and decrypt files with AES-256-CBC. Which input is required by both operations and must remain secret to maintain confidentiality?",
   "options": [
    "The screen resolution of the workstation.",
    "The brand of the user's CPU.",
    "The exact size of the file in megabytes.",
    "The symmetric encryption key (and IV/passphrase derived material)."
   ],
   "correct": [
    3
   ],
   "explanation": "AES is symmetric: the same secret key encrypts and decrypts.",
   "image": null,
   "set": 1
  },
  {
   "id": "ps5",
   "module": 26,
   "type": "single",
   "question": "Which of these is not one of the four standard risk treatment options?",
   "options": [
    "Ignore",
    "Avoid",
    "Mitigate",
    "Transfer"
   ],
   "correct": [
    0
   ],
   "explanation": "The four options are avoid, mitigate, transfer, and accept. Some variants use Retain, which means the same as Accept.",
   "image": null,
   "set": 2
  },
  {
   "id": "ps6",
   "module": 10,
   "type": "single",
   "question": "Which technique does not relate to ensuring data integrity?",
   "options": [
    "Normalization",
    "Hashing",
    "Digital signature",
    "Checksum"
   ],
   "correct": [
    0
   ],
   "explanation": "Hashes, checksums, and signatures verify integrity. Normalization converts data to a common form.",
   "image": null,
   "set": 1
  },
  {
   "id": "ps7",
   "module": 15,
   "type": "single",
   "question": "Which of the following protects web applications by filtering HTTP traffic?",
   "options": [
    "Web application firewall",
    "DHCP server",
    "Integrity checker",
    "Password vault"
   ],
   "correct": [
    0
   ],
   "explanation": "A WAF inspects HTTP requests and blocks attacks such as SQL injection and XSS.",
   "image": null,
   "set": 2
  }
 ]
};
