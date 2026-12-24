/* вопросы с сайта курса, без изменений */
window.ENOTQ={
  "source": "https://csf.seruen.kz",
  "questions": [
    {
      "id": 1,
      "module": 6,
      "set": 1,
      "type": "single",
      "question": "In an NTP hierarchy, which level consists of high-precision timekeeping devices, such as atomic or GPS clocks, that are assumed to be accurate with little or no delay?",
      "options": [
        "Stratum 1",
        "Stratum 2",
        "Stratum 0",
        "Stratum 3"
      ],
      "correct": [
        2
      ],
      "explanation": "Stratum 0 devices are the authoritative time sources themselves. Stratum 1 servers connect directly to them, and stratum 2 servers synchronize from stratum 1 over the network.",
      "image": null
    },
    {
      "id": 2,
      "module": 19,
      "set": 1,
      "type": "single",
      "question": "Why might a threat actor target the NTP infrastructure of an organization?",
      "options": [
        "To corrupt the timestamps used to correlate logged events",
        "To obtain the private keys stored on the stratum 1 time servers",
        "To harvest DHCP leases from synchronized clients",
        "To bypass ACLs that filter UDP traffic"
      ],
      "correct": [
        0
      ],
      "explanation": "Accurate timestamps let analysts correlate events across devices. Corrupting time information hides the traces of an ongoing exploit. NTP systems have also been abused to direct DDoS attacks.",
      "image": null
    },
    {
      "id": 3,
      "module": 4,
      "set": 1,
      "type": "single",
      "question": "A rogue DHCP server hands out the address of an attacker-controlled DNS server to clients. What is the most likely consequence?",
      "options": [
        "Clients lose all IP connectivity outside their local subnet",
        "The legitimate DHCP pool is exhausted",
        "All client traffic is mirrored to a SPAN port",
        "Users are redirected to malicious websites"
      ],
      "correct": [
        3
      ],
      "explanation": "With a wrong DNS server, name lookups are answered by the attacker, which points users to malicious websites. A wrong default gateway, by contrast, is used for a MiTM attack.",
      "image": null
    },
    {
      "id": 4,
      "module": 4,
      "set": 1,
      "type": "single",
      "question": "A rogue DHCP server assigns clients an invalid IP address and an invalid default gateway. Which type of attack results?",
      "options": [
        "A MiTM attack on client traffic",
        "A DoS attack on the DHCP client",
        "DNS cache poisoning of the resolver",
        "ARP poisoning of the router"
      ],
      "correct": [
        1
      ],
      "explanation": "An invalid IP configuration leaves the client unable to communicate, which is a denial of service. Supplying the attacker's own address as the gateway would instead enable a MiTM attack.",
      "image": null
    },
    {
      "id": 5,
      "module": 8,
      "set": 1,
      "type": "single",
      "question": "An analyst wants the group that owns a Linux file to be able to read and write it, without changing who owns the file. Which command should be used?",
      "options": [
        "chown",
        "chmod",
        "chgrp",
        "passwd"
      ],
      "correct": [
        1
      ],
      "explanation": "chmod modifies file permissions. chown changes the ownership of a file, and passwd changes a user's password.",
      "image": null
    },
    {
      "id": 6,
      "module": 8,
      "set": 1,
      "type": "single",
      "question": "A Linux file has the octal permissions 754. What access does this give?",
      "options": [
        "Owner rwx, group rw-, others r--",
        "Owner rw-, group r-x, others --x",
        "Owner r-x, group rwx, others r--",
        "Owner rwx, group r-x, others r--"
      ],
      "correct": [
        3
      ],
      "explanation": "Each octal digit maps to three bits: 7 = rwx, 5 = r-x (read and execute), 4 = r-- (read only). The digits apply to the owner, group, and others, in that order.",
      "image": null
    },
    {
      "id": 7,
      "module": 25,
      "set": 1,
      "type": "single",
      "question": "Which CVSS exploitability metric reflects how close the threat actor must be to the vulnerable component?",
      "options": [
        "Attack vector",
        "Attack complexity",
        "Scope",
        "Privileges required"
      ],
      "correct": [
        0
      ],
      "explanation": "Attack vector reflects the threat actor's proximity: Network, Adjacent, Local, or Physical. The more remote the attacker can be, the higher the severity.",
      "image": null
    },
    {
      "id": 8,
      "module": 25,
      "set": 1,
      "type": "single",
      "question": "What does the CVSS base metric Attack complexity express?",
      "options": [
        "The level of access the attacker must already hold",
        "Whether a user must take some action for the exploit to succeed",
        "Components outside the attacker's control the exploit needs",
        "The impact of the exploit on confidentiality"
      ],
      "correct": [
        2
      ],
      "explanation": "Attack complexity counts the components (software, hardware, or networks) that are beyond the attacker's control but must be present for the exploit to succeed. Required access is measured by Privileges required.",
      "image": null
    },
    {
      "id": 9,
      "module": 19,
      "set": 1,
      "type": "single",
      "question": "A network uses PAT so that every host leaves through one inside global address. What monitoring problem does this create?",
      "options": [
        "Reading the payload of HTTPS sessions",
        "Receiving syslog messages from the edge router over UDP",
        "Detecting long subdomains in DNS queries",
        "Identifying which inside host sent the traffic"
      ],
      "correct": [
        3
      ],
      "explanation": "With PAT, many inside addresses are hidden behind one public address, so it is hard to log which internal host sent or received specific traffic. NAT/PAT also breaks NetFlow flows at the gateway.",
      "image": null
    },
    {
      "id": 10,
      "module": 19,
      "set": 1,
      "type": "single",
      "question": "How is a NetFlow flow defined?",
      "options": [
        "It is bidirectional and identified by the TCP session ID",
        "It contains the full packet payloads of one conversation in both directions",
        "It is unidirectional, defined by shared addresses and ports",
        "It is identified by the MAC addresses of both endpoints"
      ],
      "correct": [
        2
      ],
      "explanation": "NetFlow flows are unidirectional and defined by shared addresses and ports. NetFlow records metadata about the flow, not the full packet contents.",
      "image": null
    },
    {
      "id": 11,
      "module": 16,
      "set": 1,
      "type": "single",
      "question": "Which ZPF action keeps session information for TCP and UDP traffic and automatically permits the matching return traffic?",
      "options": [
        "pass",
        "inspect",
        "drop",
        "police"
      ],
      "correct": [
        1
      ],
      "explanation": "inspect performs stateful packet inspection, so replies to permitted sessions are allowed back. pass forwards traffic without tracking state, and drop discards it.",
      "image": null
    },
    {
      "id": 12,
      "module": 16,
      "set": 1,
      "type": "single",
      "question": "On a router with ZPF, traffic enters an interface that belongs to a zone and must exit an interface that has no zone. What happens to it?",
      "options": [
        "It is dropped",
        "It is passed",
        "It is inspected",
        "It is passed and logged"
      ],
      "correct": [
        0
      ],
      "explanation": "If one interface is a zone member and the other is not, the traffic is dropped, whether or not a zone pair exists. Traffic between interfaces in the same zone is passed without filtering.",
      "image": null
    },
    {
      "id": 13,
      "module": 8,
      "set": 1,
      "type": "single",
      "question": "After a Linux process calls fork, what is the calling process called?",
      "options": [
        "The parent process",
        "The child process",
        "The daemon process",
        "The zombie process"
      ],
      "correct": [
        0
      ],
      "explanation": "The process that calls fork becomes the parent, and the newly created process is its child. The two have different PIDs but run the same program code.",
      "image": null
    },
    {
      "id": 14,
      "module": 8,
      "set": 1,
      "type": "single",
      "question": "Which Linux command lists running processes and keeps updating the list dynamically until the user presses q?",
      "options": [
        "ps",
        "top",
        "kill",
        "chmod"
      ],
      "correct": [
        1
      ],
      "explanation": "top keeps displaying running processes dynamically. ps shows a snapshot taken when it is run, and kill removes, restarts, or pauses a process.",
      "image": null
    },
    {
      "id": 15,
      "module": 26,
      "set": 1,
      "type": "single",
      "question": "A database server is valued at $50,000. A threat would destroy 20% of it (EF = 0.2), and the threat is expected once every two years (ARO = 0.5). What is the ALE?",
      "options": [
        "$10,000",
        "$20,000",
        "$5,000",
        "$25,000"
      ],
      "correct": [
        2
      ],
      "explanation": "ALE = asset value x EF x ARO = 50,000 x 0.2 x 0.5 = $5,000. $10,000 is the loss from a single occurrence, before the ARO is applied.",
      "image": null
    },
    {
      "id": 16,
      "module": 26,
      "set": 1,
      "type": "single",
      "question": "Which statement about the annualized rate of occurrence (ARO) is correct?",
      "options": [
        "It is the percentage of the asset value lost in a single incident",
        "It equals 1.0 whenever a total loss occurs",
        "It is the replacement cost of the asset",
        "It can exceed 100% for losses that recur in a year"
      ],
      "correct": [
        3
      ],
      "explanation": "ARO is the probability of a loss during the year, so it can be above 100% for threats that recur. The percentage of the asset lost, which is 1.0 for a total loss, is the exposure factor.",
      "image": null
    },
    {
      "id": 17,
      "module": 24,
      "set": 1,
      "type": "single",
      "question": "The U.S. government sponsored which organization to create and maintain the Common Vulnerabilities and Exposures (CVE) catalog?",
      "options": [
        "FIRST",
        "SANS Institute",
        "MITRE",
        "Cisco Talos"
      ],
      "correct": [
        2
      ],
      "explanation": "MITRE maintains the CVE list and assigns the unique CVE Identifiers that make vulnerability data easier to share.",
      "image": null
    },
    {
      "id": 18,
      "module": 24,
      "set": 1,
      "type": "single",
      "question": "Which specification defines an application layer protocol that carries cyber threat intelligence over HTTPS and is designed to support STIX?",
      "options": [
        "TAXII",
        "CybOX",
        "MISP",
        "AIS"
      ],
      "correct": [
        0
      ],
      "explanation": "TAXII (Trusted Automated Exchange of Indicator Information) carries CTI over HTTPS and is designed to support STIX. CybOX is a set of schemas that has been incorporated into STIX.",
      "image": null
    },
    {
      "id": 19,
      "module": 17,
      "set": 1,
      "type": "single",
      "question": "A user installs virtualization software on a laptop that already runs Windows, and then creates VMs inside that application. What kind of virtualization is this?",
      "options": [
        "Type 1 (hardware) hypervisor",
        "Virtual Desktop Infrastructure",
        "Container engine",
        "Type 2 (hosted) hypervisor"
      ],
      "correct": [
        3
      ],
      "explanation": "In hosted virtualization (type II), an application running on the host OS creates the VMs. A type 1 hypervisor runs directly on the hardware.",
      "image": null
    },
    {
      "id": 20,
      "module": 17,
      "set": 1,
      "type": "single",
      "question": "What distinguishes a container from a virtual machine?",
      "options": [
        "It includes a complete guest operating system",
        "It holds only an application and its dependencies",
        "It requires a type 1 hypervisor installed on bare metal",
        "It cannot be moved between hosts"
      ],
      "correct": [
        1
      ],
      "explanation": "A container contains just the application and its dependencies and uses an engine, such as Docker, for OS emulation, so it can be moved around easily. A VM runs a full guest OS on a hypervisor.",
      "image": null
    },
    {
      "id": 21,
      "module": 27,
      "set": 1,
      "type": "single",
      "question": "In the NIST digital forensics process, which phase involves decompressing or decrypting the collected data and removing information that is irrelevant to the investigation?",
      "options": [
        "Collection",
        "Examination",
        "Analysis",
        "Reporting"
      ],
      "correct": [
        1
      ],
      "explanation": "Examination assesses the collected data and extracts the relevant information from it. Analysis then draws conclusions, for example by correlating data from several sources.",
      "image": null
    },
    {
      "id": 22,
      "module": 27,
      "set": 1,
      "type": "single",
      "question": "Following RFC 3227 guidance on volatility, which evidence should be collected first?",
      "options": [
        "Temporary file systems",
        "Remote logging and monitoring data",
        "Archival media and backups",
        "Memory registers and caches"
      ],
      "correct": [
        3
      ],
      "explanation": "Collection should start with the most volatile evidence and move to the least volatile. Registers and caches come first, and archival media such as backups come last.",
      "image": null
    },
    {
      "id": 23,
      "module": 1,
      "set": 1,
      "type": "single",
      "question": "An attacker forces an application that is designed to handle tasks in a specific sequence to run two operations at the same time. Which attack is this?",
      "options": [
        "Race condition attack",
        "Directory traversal",
        "Buffer overflow",
        "Cross-site scripting (XSS)"
      ],
      "correct": [
        0
      ],
      "explanation": "A race condition (time of check / time of use) attack forces a system to perform two or more operations simultaneously when they were meant to run in order.",
      "image": null
    },
    {
      "id": 24,
      "module": 1,
      "set": 1,
      "type": "single",
      "question": "How does a resource exhaustion attack differ from a classic network DoS attack?",
      "options": [
        "It always needs a large botnet of compromised hosts to succeed",
        "It reads files outside the website directory",
        "It consumes server hardware resources, not bandwidth",
        "It submits commands from a trusted user's browser"
      ],
      "correct": [
        2
      ],
      "explanation": "Resource exhaustion attacks crash or hang a target by consuming its hardware resources, rather than flooding network bandwidth as a DoS attack does.",
      "image": null
    },
    {
      "id": 25,
      "module": 3,
      "set": 1,
      "type": "single",
      "question": "Which ICMP message can a threat actor use to inject bogus route entries into the routing table of a target host?",
      "options": [
        "ICMP echo request",
        "ICMP mask reply",
        "ICMP unreachable",
        "ICMP router discovery"
      ],
      "correct": [
        3
      ],
      "explanation": "ICMP router discovery messages can inject false routes into a host's routing table. Echo messages are used for host verification and DoS, and unreachables are used for reconnaissance and scanning.",
      "image": null
    },
    {
      "id": 26,
      "module": 3,
      "set": 1,
      "type": "single",
      "question": "A threat actor wants to map the internal IP network of an organization. Which ICMP message is associated with this goal?",
      "options": [
        "ICMP redirect",
        "ICMP router discovery",
        "ICMP mask reply",
        "ICMP echo reply"
      ],
      "correct": [
        2
      ],
      "explanation": "ICMP mask replies can reveal subnet information and are used to map an internal IP network. Redirects are used to steer traffic through a compromised device.",
      "image": null
    },
    {
      "id": 27,
      "module": 5,
      "set": 1,
      "type": "single",
      "question": "A wireless client already knows the SSID it wants. In active discovery mode, how does it find a matching AP?",
      "options": [
        "It waits for beacon frames from the AP",
        "It broadcasts probe requests on several channels",
        "It asks the WLC for a list of nearby APs and their SSIDs",
        "It sends a DHCP discover message"
      ],
      "correct": [
        1
      ],
      "explanation": "In active mode, the client starts the process by broadcasting probe requests. APs configured with that SSID reply with a probe response. Waiting for beacons is passive mode.",
      "image": null
    },
    {
      "id": 28,
      "module": 5,
      "set": 1,
      "type": "single",
      "question": "An administrator enables SSID cloaking on an AP. What is the effect?",
      "options": [
        "Clients must enter the SSID manually",
        "All traffic is encrypted with AES",
        "Only listed MAC addresses can associate",
        "The AP stops responding to RADIUS"
      ],
      "correct": [
        0
      ],
      "explanation": "SSID cloaking disables the SSID beacon frame, so clients have to enter the SSID manually. It is a weak measure, because hidden SSIDs are still easy to discover.",
      "image": null
    },
    {
      "id": 29,
      "module": 14,
      "set": 1,
      "type": "single",
      "question": "An ACE must match only the hosts of subnet 172.16.5.8/29. Which wildcard mask is required?",
      "options": [
        "0.0.0.7",
        "0.0.0.15",
        "0.0.0.248",
        "0.0.0.3"
      ],
      "correct": [
        0
      ],
      "explanation": "Subtract the subnet mask from 255.255.255.255: 255.255.255.255 - 255.255.255.248 = 0.0.0.7.",
      "image": null
    },
    {
      "id": 30,
      "module": 14,
      "set": 1,
      "type": "single",
      "question": "In a Cisco IOS ACE, which keyword can replace the wildcard mask 255.255.255.255?",
      "options": [
        "host",
        "any",
        "all",
        "established"
      ],
      "correct": [
        1
      ],
      "explanation": "any substitutes for 255.255.255.255, which ignores every address bit and matches any address. host substitutes for 0.0.0.0, which matches one exact address.",
      "image": null
    },
    {
      "id": 31,
      "module": 17,
      "set": 2,
      "type": "single",
      "question": "Microsegmentation runs several smaller, isolated networks on virtual topologies. What security benefit does this give in the cloud?",
      "options": [
        "Removing the need for encryption of data at rest",
        "Faster physical links between data centers",
        "More granular control over traffic and workflows",
        "Centralized storage of all audit logs"
      ],
      "correct": [
        2
      ],
      "explanation": "Because the isolated networks are defined entirely in software, microsegmentation (also called hypersegregation) allows much more granular control of security for traffic and workflows, with no added hardware cost.",
      "image": null
    },
    {
      "id": 32,
      "module": 17,
      "set": 2,
      "type": "single",
      "question": "Cloud resources can be viewed in four layers. Which list is correct?",
      "options": [
        "Physical, data link, network, transport, application",
        "Edge, fog, cloud, client",
        "Compute, storage, identity, billing",
        "Hardware, infrastructure, platform, application"
      ],
      "correct": [
        3
      ],
      "explanation": "Cloud resources are described in four layers: hardware, infrastructure, platform, and application. The service models map to the upper layers, such as IaaS to infrastructure and SaaS to application.",
      "image": null
    },
    {
      "id": 33,
      "module": 21,
      "set": 2,
      "type": "single",
      "question": "In Security Onion, which full-featured HIDS replaces OSSEC and also needs agents on the monitored hosts?",
      "options": [
        "Suricata",
        "Zeek",
        "Wazuh",
        "Sguil"
      ],
      "correct": [
        2
      ],
      "explanation": "Wazuh is the HIDS that replaces OSSEC. It adds log analysis, file integrity monitoring, vulnerability detection, and configuration assessment, and it also requires agents. Suricata and Zeek are network IDSs.",
      "image": null
    },
    {
      "id": 34,
      "module": 21,
      "set": 2,
      "type": "single",
      "question": "Which NIDS in Security Onion uses behavior-based policies written as scripts, instead of signatures, to decide what to log and when to alert?",
      "options": [
        "Zeek",
        "Snort",
        "Suricata",
        "OSSEC"
      ],
      "correct": [
        0
      ],
      "explanation": "Zeek (formerly Bro) uses policy scripts rather than signatures. Snort and Suricata are signature-based NIDSs, and OSSEC is a host-based IDS.",
      "image": null
    },
    {
      "id": 35,
      "module": 20,
      "set": 2,
      "type": "single",
      "question": "An analyst reviews a record that shows the 5-tuple, a session ID, the bytes sent by each side, and the duration of a conversation, but no content. What type of data is this?",
      "options": [
        "Alert data",
        "Transaction data",
        "Full packet capture",
        "Session data"
      ],
      "correct": [
        3
      ],
      "explanation": "Session data describes a conversation between two endpoints through the 5-tuple, session ID, volume, and duration, but not the data exchanged. Transaction data contains the messages themselves, such as HTTP requests.",
      "image": null
    },
    {
      "id": 36,
      "module": 20,
      "set": 2,
      "type": "single",
      "question": "Which type of network security data is the most detailed, and also the most storage and retrieval intensive?",
      "options": [
        "Statistical data",
        "Full packet captures",
        "Session data",
        "NetFlow records"
      ],
      "correct": [
        1
      ],
      "explanation": "Full packet captures hold the actual content of conversations, such as email text, HTML, and files, which makes them the most detailed and the most storage-heavy. NetFlow records only flow metadata.",
      "image": null
    },
    {
      "id": 37,
      "module": 18,
      "set": 2,
      "type": "single",
      "question": "Which symmetric algorithm runs the DES process three times and should be avoided where possible?",
      "options": [
        "AES",
        "3DES",
        "SEAL",
        "RC4"
      ],
      "correct": [
        1
      ],
      "explanation": "3DES replaced DES by repeating the DES algorithm three times, but it is scheduled for retirement and should be avoided. AES is the recommended choice.",
      "image": null
    },
    {
      "id": 38,
      "module": 18,
      "set": 2,
      "type": "single",
      "question": "What characterizes a stream cipher, compared with a block cipher?",
      "options": [
        "It encrypts fixed 64- or 128-bit blocks",
        "It uses separate public and private keys",
        "It produces a fixed-length hash value",
        "It encrypts one bit or byte at a time"
      ],
      "correct": [
        3
      ],
      "explanation": "Stream ciphers encrypt plaintext one bit or byte at a time and are usually faster. Block ciphers transform fixed-length blocks of 64 or 128 bits.",
      "image": null
    },
    {
      "id": 39,
      "module": 24,
      "set": 2,
      "type": "single",
      "question": "Which organization acts as a focal point for cyber threat prevention and response for state, local, tribal, and territorial (SLTT) governments through the MS-ISAC?",
      "options": [
        "CIS",
        "FIRST",
        "MITRE",
        "(ISC)2"
      ],
      "correct": [
        0
      ],
      "explanation": "CIS (Center for Internet Security) serves SLTT governments through the MS-ISAC, with 24x7 threat warnings, advisories, and incident response. FIRST brings incident response teams together.",
      "image": null
    },
    {
      "id": 40,
      "module": 24,
      "set": 2,
      "type": "single",
      "question": "Which organization runs the Internet Storm Center early warning system and publishes the @RISK weekly digest?",
      "options": [
        "(ISC)2",
        "CIS",
        "SANS Institute",
        "FireEye"
      ],
      "correct": [
        2
      ],
      "explanation": "SANS resources, which are largely free, include the Internet Storm Center, NewsBites, @RISK, and a reading room of research papers.",
      "image": null
    },
    {
      "id": 41,
      "module": 5,
      "set": 2,
      "type": "single",
      "question": "Besides the officially assigned ports, which UDP ports can RADIUS also use for authentication and accounting?",
      "options": [
        "1812 and 1813",
        "49 and 50",
        "514 and 515",
        "1645 and 1646"
      ],
      "correct": [
        3
      ],
      "explanation": "RADIUS officially uses UDP 1812 for authentication and 1813 for accounting, but it can also run on UDP 1645 and 1646.",
      "image": null
    },
    {
      "id": 42,
      "module": 5,
      "set": 2,
      "type": "single",
      "question": "In WPA2-Enterprise mode, the device is authenticated by the RADIUS server. How do users then authenticate?",
      "options": [
        "With a pre-shared key",
        "With SSID cloaking",
        "With 802.1X EAP",
        "With MAC address filtering"
      ],
      "correct": [
        2
      ],
      "explanation": "Enterprise mode requires a RADIUS server, and users authenticate with 802.1X EAP. A pre-shared key is used in Personal mode.",
      "image": null
    },
    {
      "id": 43,
      "module": 3,
      "set": 2,
      "type": "single",
      "question": "An attacker sends segments with the RST bit set to two hosts, and their TCP connection is torn down at once. Which attack is this?",
      "options": [
        "TCP SYN flood",
        "TCP reset attack",
        "TCP session hijacking",
        "UDP flood attack"
      ],
      "correct": [
        1
      ],
      "explanation": "A TCP reset attack abruptly ends a connection with RST segments, instead of the normal FIN/ACK exchange. A SYN flood leaves half-open connections.",
      "image": null
    },
    {
      "id": 44,
      "module": 3,
      "set": 2,
      "type": "single",
      "question": "In a successful TCP session hijacking attack, what can the threat actor do?",
      "options": [
        "Send data to the target but not receive any",
        "Receive data from the target but not send any",
        "Decrypt TLS traffic between the hosts",
        "Reset the target's ARP cache remotely"
      ],
      "correct": [
        0
      ],
      "explanation": "The attacker spoofs one host's IP address, predicts the next sequence number, and sends an ACK. Once successful, the attacker can send data to the target but cannot receive it.",
      "image": null
    },
    {
      "id": 45,
      "module": 19,
      "set": 2,
      "type": "single",
      "question": "Which network security service can detect a website sending content from an untrusted site to a host, even when the content arrives through an iFrame?",
      "options": [
        "Cisco Web Reputation filtering",
        "NTP authentication",
        "Syslog severity-level filtering",
        "DHCP snooping"
      ],
      "correct": [
        0
      ],
      "explanation": "Web Reputation filtering can detect content sent from untrusted websites, including content delivered through hidden iFrames.",
      "image": null
    },
    {
      "id": 46,
      "module": 19,
      "set": 2,
      "type": "single",
      "question": "Why does HTTPS traffic complicate network security monitoring?",
      "options": [
        "HTTPS always uses random port numbers",
        "Packet details are unreadable to the monitoring tools",
        "HTTPS sessions cannot be logged by firewalls or proxy servers",
        "HTTPS traffic bypasses the default gateway"
      ],
      "correct": [
        1
      ],
      "explanation": "Encryption hides packet details from monitoring tools. SSL decryption and inspection is possible but raises processing and privacy issues, and HTTPS adds overhead to packet captures.",
      "image": null
    },
    {
      "id": 47,
      "module": 5,
      "set": 2,
      "type": "single",
      "question": "An employee connects a cheap wireless router to a corporate switch port without permission, which breaks company policy. What is this device called?",
      "options": [
        "Evil twin AP",
        "Lightweight AP",
        "Rogue AP",
        "Wireless LAN controller"
      ],
      "correct": [
        2
      ],
      "explanation": "A rogue AP is any AP or wireless router connected to the corporate network without authorization. An evil twin is a rogue AP that also copies a legitimate AP's SSID to intercept traffic.",
      "image": null
    },
    {
      "id": 48,
      "module": 5,
      "set": 2,
      "type": "single",
      "question": "Which wireless band is more prone to accidental interference from microwave ovens, cordless phones, and baby monitors?",
      "options": [
        "5 GHz",
        "6 GHz",
        "900 MHz",
        "2.4 GHz"
      ],
      "correct": [
        3
      ],
      "explanation": "The 2.4 GHz band is more prone to interference from household devices than the 5 GHz band. Such interference can cause an accidental wireless DoS.",
      "image": null
    },
    {
      "id": 49,
      "module": 23,
      "set": 2,
      "type": "single",
      "question": "A penetration tester gets no information about the target and attacks it from the viewpoint of a regular user. Which testing approach is this?",
      "options": [
        "White box testing",
        "Gray box testing",
        "Black box testing",
        "Credentialed scanning"
      ],
      "correct": [
        2
      ],
      "explanation": "In black box testing, the tester has no knowledge of the system's inner workings. It is the cheapest and least time-consuming approach. White box testers have full knowledge.",
      "image": null
    },
    {
      "id": 50,
      "module": 23,
      "set": 2,
      "type": "single",
      "question": "In a penetration exercise with several competing teams, which team is neutral and defines the goals and rules of the exercise?",
      "options": [
        "White team",
        "Red team",
        "Blue team",
        "Purple team"
      ],
      "correct": [
        0
      ],
      "explanation": "The white team is neutral: it sets the goals and rules and oversees the exercise. The red team attacks and the blue team defends.",
      "image": null
    },
    {
      "id": 51,
      "module": 1,
      "set": 2,
      "type": "single",
      "question": "A free game utility looks legitimate, but once installed it secretly steals files. What type of malware is this?",
      "options": [
        "Worm",
        "Logic bomb",
        "Rootkit",
        "Trojan horse"
      ],
      "correct": [
        3
      ],
      "explanation": "A Trojan horse carries out malicious operations while masking its true intent. A worm, by contrast, spreads on its own by exploiting network vulnerabilities.",
      "image": null
    },
    {
      "id": 52,
      "module": 1,
      "set": 2,
      "type": "single",
      "question": "Which type of malware modifies the operating system to create a backdoor for remote access?",
      "options": [
        "Keylogger",
        "Rootkit",
        "Ransomware",
        "Virus"
      ],
      "correct": [
        1
      ],
      "explanation": "Rootkits modify the OS to create a backdoor that attackers use for remote access, often through software vulnerabilities.",
      "image": null
    },
    {
      "id": 53,
      "module": 3,
      "set": 2,
      "type": "single",
      "question": "Which IPv6 header field is equivalent to the IPv4 Protocol field and identifies the payload type?",
      "options": [
        "Hop Limit",
        "Next Header",
        "Flow Label",
        "Traffic Class"
      ],
      "correct": [
        1
      ],
      "explanation": "Next Header indicates the payload type, so the data can be passed to the correct upper-layer protocol, just as the IPv4 Protocol field does. Traffic Class corresponds to the IPv4 DS field.",
      "image": null
    },
    {
      "id": 54,
      "module": 3,
      "set": 2,
      "type": "single",
      "question": "What is the purpose of the 20-bit Flow Label field in the IPv6 header?",
      "options": [
        "It limits how many routers a packet can cross",
        "It carries the DSCP value used for QoS marking by routers",
        "It identifies the next protocol in the payload",
        "Packets sharing a label receive the same handling"
      ],
      "correct": [
        3
      ],
      "explanation": "The Flow Label suggests that routers give all packets with the same label the same type of handling. The hop count is limited by the Hop Limit field.",
      "image": null
    },
    {
      "id": 55,
      "module": 11,
      "set": 2,
      "type": "single",
      "question": "Which process consists of inventorying all of an organization's devices and information, and then creating policies and procedures to protect them?",
      "options": [
        "Asset management",
        "Configuration management",
        "Log management",
        "Change control"
      ],
      "correct": [
        0
      ],
      "explanation": "Asset management inventories all assets and develops policies to protect them. Configuration management controls changes to a system's baseline.",
      "image": null
    },
    {
      "id": 56,
      "module": 11,
      "set": 2,
      "type": "single",
      "question": "Which stage of the asset lifecycle is the longest, and includes upgrades, patch fixes, and compliance audits?",
      "options": [
        "Deployment",
        "Maintenance",
        "Utilization",
        "Procurement"
      ],
      "correct": [
        2
      ],
      "explanation": "Utilization is the longest stage: performance is checked continuously, and upgrades, patches, new licenses, and audits happen during it. Maintenance extends the asset's productive life.",
      "image": null
    },
    {
      "id": 57,
      "module": 13,
      "set": 2,
      "type": "single",
      "question": "A system authenticates employees by analyzing their typing rhythm. Which authentication factor is this?",
      "options": [
        "Something you know",
        "Something you have",
        "Somewhere you are",
        "Something you are"
      ],
      "correct": [
        3
      ],
      "explanation": "Typing rhythm is a behavioral biometric, along with gait, voice, and gestures. Biometrics fall under the 'who you are' factor.",
      "image": null
    },
    {
      "id": 58,
      "module": 13,
      "set": 2,
      "type": "single",
      "question": "Which item is the most common method used to identify a user to a system?",
      "options": [
        "A fingerprint",
        "A smart card",
        "A username",
        "A security key fob"
      ],
      "correct": [
        2
      ],
      "explanation": "A username is the most common unique identifier. Fingerprints, smart cards, and key fobs can also serve as identifiers, but they are less common and are used more often to verify identity.",
      "image": null
    },
    {
      "id": 59,
      "module": 25,
      "set": 2,
      "type": "single",
      "question": "In a CVSS 3.1 vector string, what does AV:P indicate?",
      "options": [
        "The exploit can be launched remotely over the network",
        "Physical access to the component is needed",
        "High privileges are needed for the exploit",
        "The scope of the exploit is changed"
      ],
      "correct": [
        1
      ],
      "explanation": "AV is Attack Vector, and its values are N (Network), A (Adjacent), L (Local), and P (Physical). High privileges would appear as PR:H.",
      "image": null
    },
    {
      "id": 60,
      "module": 25,
      "set": 2,
      "type": "single",
      "question": "Which CVSS metric group does the affected organization usually complete itself, to tailor a vendor-supplied score to its local context?",
      "options": [
        "Environmental",
        "Base",
        "Temporal",
        "Exploitability"
      ],
      "correct": [
        0
      ],
      "explanation": "Vendors usually supply the Base and Temporal scores. The organization completes the Environmental group, which reflects its own environment.",
      "image": null
    },
    {
      "id": 61,
      "module": 4,
      "set": 3,
      "type": "single",
      "question": "A threat actor uses hijacked domain registration credentials to quietly create many subdomains under a legitimate parent domain, each pointing to a malicious server. Which technique is this?",
      "options": [
        "HTTP 302 cushioning",
        "Domain shadowing",
        "Fast Flux",
        "Malicious iFrame"
      ],
      "correct": [
        1
      ],
      "explanation": "Domain shadowing uses compromised domain account credentials to silently create subdomains that point to malicious servers; even if some are discovered, more can be created from the parent domain. 302 cushioning is about redirects, not creating subdomains.",
      "image": null
    },
    {
      "id": 62,
      "module": 4,
      "set": 3,
      "type": "single",
      "question": "Which DNS-based technique rapidly changes hostname-to-IP address mappings and also changes the authoritative name server, making the attack source harder to identify?",
      "options": [
        "Fast Flux",
        "Domain shadowing",
        "Double IP flux",
        "DNS tunneling"
      ],
      "correct": [
        2
      ],
      "explanation": "Double IP flux changes both the hostname-to-IP mappings and the authoritative name server. Fast Flux only keeps changing the DNS IP addresses of compromised hosts.",
      "image": null
    },
    {
      "id": 63,
      "module": 21,
      "set": 3,
      "type": "single",
      "question": "In the options section of a Snort rule, which keyword indicates which version of the rule identified by the sid is being used?",
      "options": [
        "rev",
        "classtype",
        "reference",
        "msg"
      ],
      "correct": [
        0
      ],
      "explanation": "The rev option gives the revision of the rule represented by the sid. classtype is the attack category, reference links to more information, and msg is the alert text.",
      "image": null
    },
    {
      "id": 64,
      "module": 21,
      "set": 3,
      "type": "single",
      "question": "Which part of a Snort rule contains the action, the protocol, the source and destination addresses, and the port information?",
      "options": [
        "Rule header",
        "Rule options",
        "Rule location",
        "Rule classtype"
      ],
      "correct": [
        0
      ],
      "explanation": "A Snort rule has two sections: the rule header (action, protocol, addressing, ports, direction) and the rule options in parentheses (message, content, classtype, sid, rev).",
      "image": null
    },
    {
      "id": 65,
      "module": 27,
      "set": 3,
      "type": "single",
      "question": "A CSIRT notices multiple failed logins from an unknown source on a file server. How is this sign of an incident classified?",
      "options": [
        "Precursor",
        "Indicator",
        "Artifact",
        "Baseline"
      ],
      "correct": [
        1
      ],
      "explanation": "An indicator is a sign that an incident might already have occurred or is occurring, such as multiple failed logins from an unknown source, a malware-infected host, or an IDS alert. A precursor points to an incident that might happen in the future.",
      "image": null
    },
    {
      "id": 66,
      "module": 27,
      "set": 3,
      "type": "single",
      "question": "Which activity of the incident response process might be the most difficult, because some incidents can stay unnoticed for months?",
      "options": [
        "Containment",
        "Eradication",
        "Detection",
        "Recovery"
      ],
      "correct": [
        2
      ],
      "explanation": "Detection of security incidents might be the most difficult phase: some incidents are easy to spot while others go undetected for months, and not all detection methods provide clear detail.",
      "image": null
    },
    {
      "id": 67,
      "module": 25,
      "set": 3,
      "type": "single",
      "question": "After a risk assessment, management concludes that the risk of an online service outweighs its benefit and discontinues the service. Which risk response is this?",
      "options": [
        "Risk reduction",
        "Risk sharing",
        "Risk retention",
        "Risk avoidance"
      ],
      "correct": [
        3
      ],
      "explanation": "Risk avoidance means stopping the activities that create the risk when the risk outweighs the benefit. Sharing would shift part of the risk to another party instead.",
      "image": null
    },
    {
      "id": 68,
      "module": 25,
      "set": 3,
      "type": "single",
      "question": "For which kind of risk is risk retention typically considered an acceptable response?",
      "options": [
        "Risks with high impact and cheap mitigation",
        "Risks with low impact and costly mitigation",
        "Risks that can be fully outsourced",
        "Risks matched to several threats in T-V pairing"
      ],
      "correct": [
        1
      ],
      "explanation": "Risk retention (accepting the risk and its consequences) suits risks with low potential impact and an inflated cost of mitigation, or risks so dramatic they cannot realistically be avoided, reduced, or shared.",
      "image": null
    },
    {
      "id": 69,
      "module": 20,
      "set": 3,
      "type": "single",
      "question": "Which management and reporting system can present Cisco AVC application analysis data as dashboard reports for network monitoring staff?",
      "options": [
        "Cisco Prime",
        "Cisco ISE",
        "Cisco ESA",
        "Cisco WSA"
      ],
      "correct": [
        0
      ],
      "explanation": "A management and reporting system such as Cisco Prime analyzes AVC data and presents it in dashboard reports. ESA and WSA are content filtering devices; ISE is an identity and user profiling system.",
      "image": null
    },
    {
      "id": 70,
      "module": 20,
      "set": 3,
      "type": "single",
      "question": "Which command-line utility is used to view NetFlow data collected by the nfcapd capture daemon?",
      "options": [
        "tcpdump",
        "ELSA",
        "tshark",
        "nfdump"
      ],
      "correct": [
        3
      ],
      "explanation": "nfdump provides a command-line utility for viewing NetFlow data from the nfcapd collector. tcpdump and tshark capture packets, which NetFlow does not do.",
      "image": null
    },
    {
      "id": 71,
      "module": 21,
      "set": 3,
      "type": "single",
      "question": "An IDS raises an alert for a routine software update that turns out to be harmless activity. How is this alert classified?",
      "options": [
        "True positive",
        "False negative",
        "False positive",
        "True negative"
      ],
      "correct": [
        2
      ],
      "explanation": "A false positive is an alert that does not indicate an actual security incident; benign activity that causes it is called a benign trigger. A false negative is the opposite: an incident with no alert.",
      "image": null
    },
    {
      "id": 72,
      "module": 21,
      "set": 3,
      "type": "single",
      "question": "An analyst verifies that an alert reflects an actual exploit and escalates it for deeper investigation. How is the alert classified?",
      "options": [
        "True positive",
        "False positive",
        "True negative",
        "False negative"
      ],
      "correct": [
        0
      ],
      "explanation": "A true positive is an alert verified to be an actual security incident; it is the desired type of alert because the rule worked correctly.",
      "image": null
    },
    {
      "id": 73,
      "module": 26,
      "set": 3,
      "type": "single",
      "question": "A company posts signs warning that intruders will be prosecuted, to discourage attempts to enter its data center. Which functional security control is this?",
      "options": [
        "Deterrent control",
        "Detective control",
        "Corrective control",
        "Recovery control"
      ],
      "correct": [
        0
      ],
      "explanation": "A deterrent control aims to discourage something from happening. Detective controls discover a breach after it has occurred, and corrective/recovery controls restore systems afterwards.",
      "image": null
    },
    {
      "id": 74,
      "module": 26,
      "set": 3,
      "type": "single",
      "question": "Fences and door locks that physically separate people from systems belong to which type of security control?",
      "options": [
        "Administrative",
        "Technical",
        "Physical",
        "Logical"
      ],
      "correct": [
        2
      ],
      "explanation": "Physical controls are mechanisms such as fences and locks that protect systems, facilities, personnel, and resources. Administrative controls are policies and procedures; technical controls are hardware or software.",
      "image": null
    },
    {
      "id": 75,
      "module": 13,
      "set": 3,
      "type": "single",
      "question": "Which AAA accounting type records system-level events, such as a device reboot or accounting being turned on or off?",
      "options": [
        "EXEC accounting",
        "Network accounting",
        "Command accounting",
        "System accounting"
      ],
      "correct": [
        3
      ],
      "explanation": "System accounting captures information about all system-level events, for example when the system reboots or when accounting is turned on or off.",
      "image": null
    },
    {
      "id": 76,
      "module": 13,
      "set": 3,
      "type": "single",
      "question": "Which AAA accounting type captures information about all outbound connections, such as SSH, made from the AAA client?",
      "options": [
        "Connection accounting",
        "Resource accounting",
        "EXEC accounting",
        "Network accounting"
      ],
      "correct": [
        0
      ],
      "explanation": "Connection accounting records outbound connections made from the AAA client. EXEC accounting covers user terminal sessions, and network accounting covers PPP sessions with packet and byte counts.",
      "image": null
    },
    {
      "id": 77,
      "module": 3,
      "set": 3,
      "type": "single",
      "question": "A threat actor sends packets with a false source IP address and is able to see the replies the target sends back. Which kind of spoofing is this?",
      "options": [
        "Blind spoofing",
        "DHCP spoofing",
        "MAC address spoofing",
        "Non-blind spoofing"
      ],
      "correct": [
        3
      ],
      "explanation": "In non-blind spoofing the attacker can see the traffic between the host and the target and inspects the reply packets. In blind spoofing the attacker cannot see that traffic; it is typically used in DoS attacks.",
      "image": null
    },
    {
      "id": 78,
      "module": 3,
      "set": 3,
      "type": "single",
      "question": "What does a threat actor need in order to carry out a MAC address spoofing attack?",
      "options": [
        "Administrator access to a DNS server",
        "Control of an upstream ISP router",
        "Access to the internal network",
        "A valid certificate from a public CA"
      ],
      "correct": [
        2
      ],
      "explanation": "MAC address spoofing is performed when threat actors have access to the internal network: they change their host's MAC address to match a known target host so the switch updates its CAM table.",
      "image": null
    },
    {
      "id": 79,
      "module": 18,
      "set": 3,
      "type": "single",
      "question": "A VPN design requires the Diffie-Hellman group that uses a 4096-bit prime number. Which group should be configured?",
      "options": [
        "Group 5",
        "Group 14",
        "Group 15",
        "Group 16"
      ],
      "correct": [
        3
      ],
      "explanation": "DH Group 16 uses 4096 bits. Group 5 is 1536, Group 14 is 2048, and Group 15 is 3072 bits; higher groups are more secure but take longer to compute.",
      "image": null
    },
    {
      "id": 80,
      "module": 18,
      "set": 3,
      "type": "single",
      "question": "Which statement about the shared secret key produced by Diffie-Hellman is true?",
      "options": [
        "It is sent encrypted with the peer's public key",
        "It is never exchanged between the parties",
        "It is issued by a trusted certificate authority",
        "It is derived from a pre-shared password"
      ],
      "correct": [
        1
      ],
      "explanation": "With DH, both parties compute the identical shared secret independently; the key itself is never exchanged, yet both can use it to encrypt traffic (for example in IPsec VPNs or SSH).",
      "image": null
    },
    {
      "id": 81,
      "module": 11,
      "set": 3,
      "type": "single",
      "question": "An organization uses firewalls from two different vendors at its perimeter so that a technique that defeats one will not work against the other. Which defense strategy is this?",
      "options": [
        "Diversity",
        "Limiting",
        "Layering",
        "Obscurity"
      ],
      "correct": [
        0
      ],
      "explanation": "Diversity means the defense layers must be different, so if one layer is penetrated the same technique will not work on the others. Layering alone only requires multiple barriers, not different ones.",
      "image": null
    },
    {
      "id": 82,
      "module": 11,
      "set": 3,
      "type": "single",
      "question": "Restricting each user to only the level of access required to do their job reflects which defense strategy?",
      "options": [
        "Limiting",
        "Simplicity",
        "Obscurity",
        "Diversity"
      ],
      "correct": [
        0
      ],
      "explanation": "Limiting access to data and information reduces the possibility of a threat; each user should have only the access needed for their job.",
      "image": null
    },
    {
      "id": 83,
      "module": 1,
      "set": 3,
      "type": "single",
      "question": "A remote administrative tool (RAT) running on a victim's machine gives an attacker administrative control without going through the standard authentication procedures. What has the RAT installed?",
      "options": [
        "Logic bomb",
        "Worm",
        "Backdoor",
        "Grayware"
      ],
      "correct": [
        2
      ],
      "explanation": "A backdoor provides unauthorized access by bypassing standard authentication; a RAT installs a backdoor to give administrative control over the target computer.",
      "image": null
    },
    {
      "id": 84,
      "module": 1,
      "set": 3,
      "type": "single",
      "question": "Which type of malware stays inactive until a trigger, such as a specific date or a database entry, sets off its malicious code?",
      "options": [
        "Ransomware",
        "Rootkit",
        "Trojan horse",
        "Logic bomb"
      ],
      "correct": [
        3
      ],
      "explanation": "A logic bomb waits for a trigger event; once activated it can sabotage database records, erase files, or attack operating systems and applications.",
      "image": null
    },
    {
      "id": 85,
      "module": 5,
      "set": 3,
      "type": "single",
      "question": "A small office wants wireless users to authenticate with a pre-shared password and has no RADIUS server. Which method fits this requirement?",
      "options": [
        "WPA2 Personal",
        "WPA2 Enterprise",
        "802.1X with EAP",
        "Open system authentication"
      ],
      "correct": [
        0
      ],
      "explanation": "WPA2 Personal is intended for home and small office networks, where users authenticate with a pre-shared key (PSK). WPA2 Enterprise requires a RADIUS server and 802.1X/EAP.",
      "image": null
    },
    {
      "id": 86,
      "module": 5,
      "set": 3,
      "type": "single",
      "question": "Which UDP port is officially assigned for RADIUS authentication?",
      "options": [
        "1645",
        "1813",
        "1812",
        "1646"
      ],
      "correct": [
        2
      ],
      "explanation": "RADIUS officially uses UDP 1812 for authentication and 1813 for accounting; it can also operate on the older ports 1645 and 1646.",
      "image": null
    },
    {
      "id": 87,
      "module": 25,
      "set": 3,
      "type": "single",
      "question": "Which server profile element describes the TCP and UDP daemons and ports that are normally allowed to be open on the server?",
      "options": [
        "Critical asset address space",
        "Software environment",
        "Listening ports",
        "Service accounts"
      ],
      "correct": [
        2
      ],
      "explanation": "Listening ports are the TCP and UDP daemons and ports normally allowed to be open. Critical asset address space is a network profile element, not a server profile element.",
      "image": null
    },
    {
      "id": 88,
      "module": 25,
      "set": 3,
      "type": "single",
      "question": "In server profiling, which element defines the type of service that an application is allowed to run?",
      "options": [
        "Logged in users and accounts",
        "Service accounts",
        "Software environment",
        "Session duration"
      ],
      "correct": [
        1
      ],
      "explanation": "Service accounts define the type of service an application is allowed to run. Software environment covers permitted tasks, processes, and applications; logged in users and accounts define user access and behavior.",
      "image": null
    },
    {
      "id": 89,
      "module": 14,
      "set": 3,
      "type": "single",
      "question": "An administrator writes an extended ACL that filters on both source and destination addresses. Where should it be placed?",
      "options": [
        "On the router with the most interfaces",
        "As close to the destination as possible",
        "Only on the internet edge router",
        "As close to the source as possible"
      ],
      "correct": [
        3
      ],
      "explanation": "Extended ACLs should be placed as close as possible to the source of the traffic to be filtered, so unwanted traffic is dropped before it uses bandwidth. Standard ACLs go close to the destination.",
      "image": null
    },
    {
      "id": 90,
      "module": 14,
      "set": 3,
      "type": "single",
      "question": "On which information does a standard IPv4 ACL filter traffic?",
      "options": [
        "Source and destination IPv4 addresses",
        "Source IPv4 address only",
        "Destination port number only",
        "Source MAC address only"
      ],
      "correct": [
        1
      ],
      "explanation": "Standard ACLs filter at Layer 3 using only the source IPv4 address. Extended ACLs can also use the destination address, protocol, and ports.",
      "image": null
    },
    {
      "id": 91,
      "module": 13,
      "set": 4,
      "type": "single",
      "question": "A military system assigns security labels to information and grants access according to each user's clearance level. Which access control model is in use?",
      "options": [
        "Discretionary access control",
        "Role-based access control",
        "Mandatory access control",
        "Rule-based access control"
      ],
      "correct": [
        2
      ],
      "explanation": "Mandatory access control applies the strictest control: every object has a label and every user has a clearance. In discretionary access control, the owner decides who gets access.",
      "image": null
    },
    {
      "id": 92,
      "module": 13,
      "set": 4,
      "type": "single",
      "question": "Which access control model grants access based on attributes of the user, the resource, and environmental factors such as the time of day?",
      "options": [
        "Role-based access control",
        "Rule-based access control",
        "Discretionary access control",
        "Attribute-based access control"
      ],
      "correct": [
        3
      ],
      "explanation": "ABAC considers attributes of the object, the subject, and environmental factors such as time of day. RBAC is based on job roles; rule-based control uses ACL rules set by security staff.",
      "image": null
    },
    {
      "id": 93,
      "module": 17,
      "set": 4,
      "type": "single",
      "question": "How does a container differ from a virtual machine?",
      "options": [
        "It includes its own full guest operating system",
        "It can run only on a type 1 hypervisor",
        "It cannot be moved to a different host",
        "It holds only the app and its dependencies"
      ],
      "correct": [
        3
      ],
      "explanation": "Unlike a VM, a container consists of just the application and its dependencies and uses an engine for OS emulation. Containers can be easily moved between hosts, and tools like Kubernetes manage them.",
      "image": null
    },
    {
      "id": 94,
      "module": 17,
      "set": 4,
      "type": "single",
      "question": "Which hypervisor type runs the guest operating system directly on the hardware platform, under the control of the host system?",
      "options": [
        "Type 1 (hardware virtualization)",
        "Type 2 (hosted virtualization)",
        "Container engine (OS emulation)",
        "Docker (OS-level virtualization)"
      ],
      "correct": [
        0
      ],
      "explanation": "A type 1 hypervisor provides hardware virtualization. A type 2 hypervisor is an application on the host machine that creates VMs made entirely of software.",
      "image": null
    },
    {
      "id": 95,
      "module": 26,
      "set": 4,
      "type": "single",
      "question": "An organization exercises due care: it takes reasonable steps that lower potential loss, although the risk still exists. Which risk level results?",
      "options": [
        "Lower risk",
        "High risk",
        "Acceptable risk",
        "Inherent risk"
      ],
      "correct": [
        0
      ],
      "explanation": "Exercising due care lowers the level of risk. Acceptable risk is reached through due diligence, where multiple controls are implemented to prevent potential loss.",
      "image": null
    },
    {
      "id": 96,
      "module": 26,
      "set": 4,
      "type": "single",
      "question": "Which risk level results from negligence, where no actions or controls are taken to lower risk?",
      "options": [
        "Lower risk",
        "Acceptable risk",
        "Residual risk",
        "High risk"
      ],
      "correct": [
        3
      ],
      "explanation": "Negligence leads to high risk: the threat is extremely high and the cost of an incident could be catastrophic.",
      "image": null
    },
    {
      "id": 97,
      "module": 11,
      "set": 4,
      "type": "single",
      "question": "During which asset lifecycle stage is an asset inspected for defects, tagged with a barcode, and moved from inventory to in-use?",
      "options": [
        "Procurement",
        "Deployment",
        "Utilization",
        "Maintenance"
      ],
      "correct": [
        1
      ],
      "explanation": "In the deployment stage the asset is assembled, inspected, tested, and tagged for tracking, then moves from inventory to in-use. Procurement is the purchase and adding to inventory.",
      "image": null
    },
    {
      "id": 98,
      "module": 11,
      "set": 4,
      "type": "single",
      "question": "At which asset lifecycle stage must all data be wiped and any environmentally hazardous parts be handled according to local guidelines?",
      "options": [
        "Maintenance",
        "Utilization",
        "Disposal",
        "Procurement"
      ],
      "correct": [
        2
      ],
      "explanation": "Disposal happens at the end of the asset's productive life: all data must be wiped, and hazardous parts disposed of according to local guidelines.",
      "image": null
    },
    {
      "id": 99,
      "module": 26,
      "set": 4,
      "type": "single",
      "question": "A company buys cyber insurance and a maintenance contract to cover a risk instead of handling it itself. Which risk mitigation strategy is this?",
      "options": [
        "Accept the risk and periodically reassess",
        "Reduce the risk by implementing controls",
        "Avoid the risk by changing the approach",
        "Transfer the risk to a third party"
      ],
      "correct": [
        3
      ],
      "explanation": "Outsourcing services, purchasing insurance, and purchasing maintenance contracts are all examples of transferring risk to a third party.",
      "image": null
    },
    {
      "id": 100,
      "module": 26,
      "set": 4,
      "type": "single",
      "question": "Developing software incrementally and releasing regular updates and patches is an example of which risk mitigation strategy?",
      "options": [
        "Reduce the risk by implementing controls",
        "Transfer the risk to a third party",
        "Accept the risk and periodically reassess",
        "Avoid the risk by changing the approach"
      ],
      "correct": [
        0
      ],
      "explanation": "Modern methodologies reduce risk by developing software incrementally and providing regular updates and patches to address vulnerabilities and misconfigurations.",
      "image": null
    },
    {
      "id": 101,
      "module": 21,
      "set": 4,
      "type": "single",
      "question": "Which utility included with Security Onion automatically downloads new Snort rules from Snort.org?",
      "options": [
        "PulledPork",
        "Sguil",
        "Kibana",
        "CapME"
      ],
      "correct": [
        0
      ],
      "explanation": "PulledPork is the rule management utility that automatically downloads Snort rules. Sguil is the alert console, Kibana is a dashboard, and CapME shows pcap transcripts.",
      "image": null
    },
    {
      "id": 102,
      "module": 21,
      "set": 4,
      "type": "single",
      "question": "Which network traffic analyzer uses policies in the form of scripts, rather than signatures or rules, to decide what to log and when to issue alerts?",
      "options": [
        "Snort",
        "Suricata",
        "Zeek",
        "OSSEC"
      ],
      "correct": [
        2
      ],
      "explanation": "Zeek uses policy scripts instead of signatures. Snort and Suricata are rule-based NIDS; OSSEC is a HIDS.",
      "image": null
    },
    {
      "id": 103,
      "module": 1,
      "set": 4,
      "type": "single",
      "question": "A free game download looks legitimate but secretly performs malicious operations on the user's computer. Which type of malware is this?",
      "options": [
        "Worm",
        "Virus",
        "Logic bomb",
        "Trojan horse"
      ],
      "correct": [
        3
      ],
      "explanation": "A Trojan horse masks its true intent: it appears legitimate but carries out malicious operations. A worm, by contrast, spreads on its own by exploiting network vulnerabilities.",
      "image": null
    },
    {
      "id": 104,
      "module": 1,
      "set": 4,
      "type": "single",
      "question": "Which type of malware usually encrypts the victim's data and holds it captive until a payment is made?",
      "options": [
        "Spyware",
        "Adware",
        "Rootkit",
        "Ransomware"
      ],
      "correct": [
        3
      ],
      "explanation": "Ransomware holds a system or its data captive until payment, usually by encrypting the data; victims may still not regain access after paying.",
      "image": null
    },
    {
      "id": 105,
      "module": 10,
      "set": 4,
      "type": "single",
      "question": "Data in transit, data at rest, and data in process make up which dimension of the cybersecurity cube?",
      "options": [
        "Security principles",
        "Safeguards",
        "Data states",
        "Integrity levels"
      ],
      "correct": [
        2
      ],
      "explanation": "The data states dimension covers data in transit, at rest (storage), and in process. Security principles are confidentiality, integrity, and availability; safeguards are technology, policy and practices, and people.",
      "image": null
    },
    {
      "id": 106,
      "module": 10,
      "set": 4,
      "type": "single",
      "question": "Which technique provides confidentiality without encryption by replacing data with a random value that has no mathematical relationship to the original?",
      "options": [
        "Hashing",
        "Tokenization",
        "Steganography",
        "Digital rights management"
      ],
      "correct": [
        1
      ],
      "explanation": "Tokenization substitutes a random token for the original data; outside the system the token is meaningless, and it can preserve the data format, which is useful for card payment processing.",
      "image": null
    },
    {
      "id": 107,
      "module": 20,
      "set": 4,
      "type": "single",
      "question": "Which type of network security data is created by analyzing other forms of network data and is compared against normal behavior to detect anomalies?",
      "options": [
        "Statistical data",
        "Session data",
        "Transaction data",
        "Full packet captures"
      ],
      "correct": [
        0
      ],
      "explanation": "Statistical data is produced by analyzing other network data; statistical characteristics of normal behavior are compared with current traffic to detect anomalies (as in NBA/NBAD).",
      "image": null
    },
    {
      "id": 108,
      "module": 20,
      "set": 4,
      "type": "single",
      "question": "Which type of data records a conversation between two endpoints, including the five-tuple, a session ID, and the amount of data transferred, but not the data itself?",
      "options": [
        "Full packet capture",
        "Transaction data",
        "Session data",
        "Alert data"
      ],
      "correct": [
        2
      ],
      "explanation": "Session data is data about the session (five-tuple, session ID, bytes transferred, duration), not the content. Transaction data is the messages exchanged during the session.",
      "image": null
    },
    {
      "id": 109,
      "module": 25,
      "set": 4,
      "type": "single",
      "question": "Which network profile element measures the amount of data passing from a given source to a given destination in each period?",
      "options": [
        "Session duration",
        "Ports used",
        "Critical asset address space",
        "Total throughput"
      ],
      "correct": [
        3
      ],
      "explanation": "Total throughput is the amount of data from a given source to a given destination per period. Session duration is the time from the start of a data flow to its termination.",
      "image": null
    },
    {
      "id": 110,
      "module": 25,
      "set": 4,
      "type": "single",
      "question": "While profiling a network, an analyst sees a sudden increase in traffic directly between client hosts. What can this indicate?",
      "options": [
        "Scheduled backups to the file server",
        "Malware spreading laterally",
        "A misconfigured DHCP scope",
        "More users streaming video"
      ],
      "correct": [
        1
      ],
      "explanation": "Most clients communicate with servers, so an increase in host-to-host traffic between clients can indicate malware spreading laterally through the network.",
      "image": null
    },
    {
      "id": 111,
      "module": 15,
      "set": 4,
      "type": "single",
      "question": "At which OSI layers does an application gateway (proxy) firewall filter information?",
      "options": [
        "Layers 2 and 3",
        "Layers 3 and 4",
        "Layers 3, 4, 5, and 7",
        "Layers 1 through 4"
      ],
      "correct": [
        2
      ],
      "explanation": "Application gateway (proxy) firewalls filter at Layers 3, 4, 5, and 7. Packet filtering firewalls work at Layer 3 and sometimes Layer 4.",
      "image": null
    },
    {
      "id": 112,
      "module": 15,
      "set": 4,
      "type": "single",
      "question": "What is a limitation of stateful firewalls?",
      "options": [
        "They cannot defend against spoofing attacks",
        "They cannot stop application layer attacks",
        "They perform worse than proxy servers",
        "They log less information than packet filters"
      ],
      "correct": [
        1
      ],
      "explanation": "Stateful firewalls do not examine the actual contents of, for example, an HTTP connection, so they cannot prevent application layer attacks. They do defend against spoofing, perform better than proxies, and log more than packet filters.",
      "image": null
    },
    {
      "id": 113,
      "module": 12,
      "set": 4,
      "type": "single",
      "question": "In the real-time operating system of an IoT device, a higher-priority task is pre-empted by a lower-priority task. Which vulnerability is this?",
      "options": [
        "Timing attack",
        "Code injection",
        "Priority inversion",
        "Side-channel leakage"
      ],
      "correct": [
        2
      ],
      "explanation": "Priority inversion, where a higher-priority task is pre-empted by a lower-priority one, is an RTOS vulnerability alongside code injection and DoS attacks.",
      "image": null
    },
    {
      "id": 114,
      "module": 12,
      "set": 4,
      "type": "single",
      "question": "Which integrated circuit, used to build some SoC devices, can be programmed or modified in the field after the device is deployed?",
      "options": [
        "ASIC",
        "FPGA",
        "TPM",
        "GPU"
      ],
      "correct": [
        1
      ],
      "explanation": "A Field-Programmable Gate Array (FPGA) can be programmed or modified in the field, so the user can make changes after deploying the device.",
      "image": null
    },
    {
      "id": 115,
      "module": 3,
      "set": 4,
      "type": "single",
      "question": "Which IPv6 header field replaces the IPv4 TTL field?",
      "options": [
        "Flow Label",
        "Traffic Class",
        "Next Header",
        "Hop Limit"
      ],
      "correct": [
        3
      ],
      "explanation": "The 8-bit Hop Limit field replaces TTL: each router decrements it, and at zero the packet is discarded and an ICMPv6 Time Exceeded message is sent. Next Header is the equivalent of the IPv4 Protocol field.",
      "image": null
    },
    {
      "id": 116,
      "module": 3,
      "set": 4,
      "type": "single",
      "question": "Which IPv4 header field identifies the payload type so the network layer can pass the data to the appropriate upper-layer protocol?",
      "options": [
        "Header checksum",
        "Differentiated Services",
        "Identification",
        "Protocol"
      ],
      "correct": [
        3
      ],
      "explanation": "The 8-bit Protocol field identifies the next-level protocol carried in the packet. The header checksum only detects errors in the IP header.",
      "image": null
    },
    {
      "id": 117,
      "module": 5,
      "set": 4,
      "type": "single",
      "question": "An administrator configures an AP so that only devices with specific physical hardware addresses can join the WLAN. Which feature is used?",
      "options": [
        "MAC address filtering",
        "SSID cloaking",
        "WPA2 Enterprise",
        "Open system authentication"
      ],
      "correct": [
        0
      ],
      "explanation": "MAC address filtering lets an administrator manually permit or deny wireless clients based on their MAC address. SSID cloaking only disables the SSID in beacon frames.",
      "image": null
    },
    {
      "id": 118,
      "module": 5,
      "set": 4,
      "type": "single",
      "question": "Why are SSID cloaking and MAC address filtering not sufficient to secure a WLAN?",
      "options": [
        "They require a separate RADIUS server",
        "SSIDs are easy to find; MACs are spoofable",
        "They only work together with WEP keys",
        "They turn off AES encryption on the AP"
      ],
      "correct": [
        1
      ],
      "explanation": "SSIDs are easily discovered even if APs do not broadcast them, and MAC addresses can be spoofed, so these early features do not keep intruders out on their own.",
      "image": null
    },
    {
      "id": 119,
      "module": 16,
      "set": 4,
      "type": "single",
      "question": "Which ZPF action is analogous to a permit statement in an ACL and does not track the state of connections?",
      "options": [
        "inspect",
        "drop",
        "pass",
        "log"
      ],
      "correct": [
        2
      ],
      "explanation": "The pass action is like an ACL permit and does not track connection state. inspect performs stateful packet inspection, and drop is like an ACL deny.",
      "image": null
    },
    {
      "id": 120,
      "module": 16,
      "set": 4,
      "type": "single",
      "question": "When configuring a zone-based policy firewall, which construct identifies the traffic to which a policy will be applied?",
      "options": [
        "class-map",
        "policy-map",
        "zone-pair",
        "security zone"
      ],
      "correct": [
        0
      ],
      "explanation": "A class-map identifies traffic using match conditions; a policy-map then defines the action, and a zone-pair is matched to the policy-map.",
      "image": null
    },
    {
      "id": 121,
      "module": 6,
      "set": 5,
      "type": "single",
      "question": "A network team wants an AAA protocol that combines authentication and authorization in one process while handling accounting separately. Which protocol matches this design?",
      "options": [
        "TACACS+",
        "RADIUS",
        "Kerberos",
        "LDAP"
      ],
      "correct": [
        1
      ],
      "explanation": "RADIUS combines authentication and authorization but separates accounting. TACACS+ instead separates all three AAA functions, which makes it more modular.",
      "image": null
    },
    {
      "id": 122,
      "module": 6,
      "set": 5,
      "type": "single",
      "question": "Which transport and port does TACACS+ use to communicate with the AAA server?",
      "options": [
        "UDP port 1812",
        "UDP port 49",
        "TCP port 49",
        "TCP port 1645"
      ],
      "correct": [
        2
      ],
      "explanation": "TACACS+ runs over TCP port 49. RADIUS uses UDP ports 1812/1813 (or the older 1645/1646).",
      "image": null
    },
    {
      "id": 123,
      "module": 23,
      "set": 5,
      "type": "single",
      "question": "A tester runs port scans directly against the target's servers to see which services respond. Which type of reconnaissance is this?",
      "options": [
        "Passive reconnaissance",
        "Footprinting",
        "OSINT gathering",
        "Active reconnaissance"
      ],
      "correct": [
        3
      ],
      "explanation": "Active reconnaissance directly interacts with the target systems, for example by port scanning. Passive reconnaissance and footprinting rely on public sources without engaging the target.",
      "image": null
    },
    {
      "id": 124,
      "module": 23,
      "set": 5,
      "type": "single",
      "question": "In which phase of a penetration test does the tester gather information about the target through reconnaissance?",
      "options": [
        "Reporting",
        "Planning",
        "Attack",
        "Discovery"
      ],
      "correct": [
        3
      ],
      "explanation": "Phase 2, Discovery, covers passive and active reconnaissance. Planning sets the rules of engagement, and Attack uses the gathered information to gain access.",
      "image": null
    },
    {
      "id": 125,
      "module": 25,
      "set": 5,
      "type": "single",
      "question": "Which CVSS metric group describes characteristics of a vulnerability that stay constant over time and across contexts?",
      "options": [
        "Temporal metric group",
        "Base metric group",
        "Environmental metric group",
        "Supplemental metric group"
      ],
      "correct": [
        1
      ],
      "explanation": "The Base metric group covers characteristics that do not change over time or between environments, using exploitability and impact metrics. The Temporal group covers characteristics that change over time.",
      "image": null
    },
    {
      "id": 126,
      "module": 25,
      "set": 5,
      "type": "single",
      "question": "According to the CVSS attack vector metric, how does severity change as the threat actor becomes more remote from the vulnerable component?",
      "options": [
        "Severity becomes higher",
        "Severity becomes lower",
        "Severity stays the same",
        "Severity is no longer scored"
      ],
      "correct": [
        0
      ],
      "explanation": "The attack vector reflects how close the threat actor is to the vulnerable component: the more remote the attacker, the higher the severity. Attackers close to or inside the network are easier to detect and mitigate.",
      "image": null
    },
    {
      "id": 127,
      "module": 22,
      "set": 5,
      "type": "single",
      "question": "A security manager refuses to monitor employees' private messages because each person has a fundamental right to privacy and to make their own choices. Which ethical perspective is this?",
      "options": [
        "Utilitarian ethics",
        "The common good approach",
        "The rights approach",
        "Situational ethics"
      ],
      "correct": [
        2
      ],
      "explanation": "The rights approach holds that individuals' fundamental rights, such as truth, privacy and safety, must be respected. Utilitarian ethics would instead judge the action only by its consequences.",
      "image": null
    },
    {
      "id": 128,
      "module": 22,
      "set": 5,
      "type": "single",
      "question": "A computer is used to store illegally downloaded videos but was not the tool used to commit the crime. Which category of cybercrime is this?",
      "options": [
        "Computer-targeted crime",
        "Computer-incidental crime",
        "Computer-assisted crime",
        "Computer-facilitated fraud"
      ],
      "correct": [
        1
      ],
      "explanation": "In computer-incidental crime the computer only holds information incidental to the crime. Computer-assisted crime uses the computer to commit the crime, such as theft or fraud.",
      "image": null
    },
    {
      "id": 129,
      "module": 11,
      "set": 5,
      "type": "single",
      "question": "Which of the following is NOT a typical function of a packet analyzer?",
      "options": [
        "Detection of network misuse",
        "Isolation of exploited systems",
        "Installing missing security patches",
        "Detection of network intrusion attempts"
      ],
      "correct": [
        2
      ],
      "explanation": "Packet analyzers intercept and log traffic and are used for traffic logging, network problem analysis, detecting misuse and intrusion attempts, and isolating exploited systems. They do not install patches.",
      "image": null
    },
    {
      "id": 130,
      "module": 11,
      "set": 5,
      "type": "single",
      "question": "An organization identifies, controls, and audits all changes made to a system's established baseline settings. What is this practice called?",
      "options": [
        "Configuration management",
        "Log management",
        "Asset lifecycle management",
        "Patch distribution"
      ],
      "correct": [
        0
      ],
      "explanation": "Configuration management means identifying, controlling and auditing the implementation of a system's baseline and any changes to it. Log management deals with generating, storing and analyzing log data.",
      "image": null
    },
    {
      "id": 131,
      "module": 16,
      "set": 5,
      "type": "single",
      "question": "In a zone-based policy firewall, traffic flows from an interface that belongs to a zone to an interface that belongs to no zone. What is the result?",
      "options": [
        "The traffic is passed",
        "The traffic is inspected",
        "The traffic is logged only",
        "The traffic is dropped"
      ],
      "correct": [
        3
      ],
      "explanation": "If one interface is a zone member and the other is not, the traffic is dropped regardless of whether a zone-pair exists. Traffic passes only when neither interface or both interfaces are in the same zone.",
      "image": null
    },
    {
      "id": 132,
      "module": 16,
      "set": 5,
      "type": "single",
      "question": "What does the self zone represent in a zone-based policy firewall?",
      "options": [
        "The router itself and its interface addresses",
        "All hosts on the inside private network segment",
        "The DMZ that holds the public-facing web servers",
        "Any router interface not assigned to a zone"
      ],
      "correct": [
        0
      ],
      "explanation": "The self zone is the router itself and includes all IP addresses assigned to its interfaces. It covers traffic sent to or from the router, such as SSH management or routing protocol traffic.",
      "image": null
    },
    {
      "id": 133,
      "module": 10,
      "set": 5,
      "type": "single",
      "question": "A hard drive is connected to a single workstation and, by default, is not shared with other computers on the network. Which storage type is this?",
      "options": [
        "Direct-attached storage (DAS)",
        "Network attached storage (NAS)",
        "Storage area network (SAN)",
        "Cloud storage"
      ],
      "correct": [
        0
      ],
      "explanation": "DAS is connected to one computer and is not set up to share its storage with other computers by default. NAS and SAN provide centralized storage over the network.",
      "image": null
    },
    {
      "id": 134,
      "module": 10,
      "set": 5,
      "type": "single",
      "question": "Which storage technology combines multiple hard drives so that the operating system sees them as a single disk, improving performance and fault tolerance?",
      "options": [
        "NAS",
        "RAID",
        "SAN",
        "DAS"
      ],
      "correct": [
        1
      ],
      "explanation": "RAID combines several disks into an array that the OS sees as one disk, which improves performance and fault tolerance. NAS and SAN are network-based storage systems.",
      "image": null
    },
    {
      "id": 135,
      "module": 18,
      "set": 5,
      "type": "single",
      "question": "A plain hash detects changes to a message. What does HMAC add because it uses a secret key known only to the sender and receiver?",
      "options": [
        "Data confidentiality",
        "Perfect forward secrecy",
        "Origin authentication",
        "Key distribution"
      ],
      "correct": [
        2
      ],
      "explanation": "Because only the two parties know the secret key, a valid HMAC digest proves the message came from the other party, giving origin authentication. HMAC does not encrypt the message, so it gives no confidentiality.",
      "image": null
    },
    {
      "id": 136,
      "module": 18,
      "set": 5,
      "type": "single",
      "question": "Which security goal guarantees that the sender of a message cannot later deny having sent it?",
      "options": [
        "Data integrity",
        "Data non-repudiation",
        "Data confidentiality",
        "Origin authentication"
      ],
      "correct": [
        1
      ],
      "explanation": "Non-repudiation guarantees the sender cannot refute the validity of a message they sent. Integrity only shows that the message was not changed in transit.",
      "image": null
    },
    {
      "id": 137,
      "module": 8,
      "set": 5,
      "type": "single",
      "question": "An analyst creates a hard link to a file and then edits the original. What happens to the hard link?",
      "options": [
        "It shows the same changes",
        "It keeps the old content until it is refreshed",
        "It becomes broken and must be recreated",
        "It turns into a symbolic link"
      ],
      "correct": [
        0
      ],
      "explanation": "A hard link points to the same location in the file system as the original, so a change to one file appears in the other. Deleting one of them does not remove the other.",
      "image": null
    },
    {
      "id": 138,
      "module": 8,
      "set": 5,
      "type": "single",
      "question": "In the output of the Linux ls -l command, what does the number right after the permission string show?",
      "options": [
        "The file size in bytes",
        "Number of hard links",
        "The owner's user ID number",
        "Inode number of the file"
      ],
      "correct": [
        1
      ],
      "explanation": "The second field of ls -l shows how many hard links the file has. The file size comes later in the line, after the owner and group.",
      "image": null
    },
    {
      "id": 139,
      "module": 4,
      "set": 5,
      "type": "single",
      "question": "A botnet hides its phishing sites behind compromised DNS hosts whose IP addresses change every few minutes. Which technique is this?",
      "options": [
        "Domain generation algorithm",
        "DNS tunneling",
        "Fast flux",
        "Domain shadowing"
      ],
      "correct": [
        2
      ],
      "explanation": "Fast flux hides malicious sites behind a quickly changing network of compromised DNS hosts whose IP addresses change within minutes. Double IP flux also changes the authoritative name server.",
      "image": null
    },
    {
      "id": 140,
      "module": 4,
      "set": 5,
      "type": "single",
      "question": "An attacker uses stolen domain account credentials to quietly create many subdomains that point to malicious servers without the domain owner noticing. Which technique is this?",
      "options": [
        "DNS domain shadowing",
        "Double IP flux",
        "Domain generation algorithm",
        "DNS cache poisoning"
      ],
      "correct": [
        0
      ],
      "explanation": "DNS domain shadowing uses gathered domain account credentials to silently create subdomains that point to malicious servers. A DGA generates random new domain names instead.",
      "image": null
    },
    {
      "id": 141,
      "module": 13,
      "set": 5,
      "type": "single",
      "question": "Which standard lets a user's account information be used by third-party services such as Facebook or Google?",
      "options": [
        "Knowledge-Based Authentication",
        "Password vault",
        "RADIUS",
        "OAuth"
      ],
      "correct": [
        3
      ],
      "explanation": "OAuth lets a user's account information be used by third-party services. A password vault only stores credentials behind one strong master password.",
      "image": null
    },
    {
      "id": 142,
      "module": 13,
      "set": 5,
      "type": "single",
      "question": "Federated identity increases the risk of a cascading effect if one partner is attacked. What is the most common way to protect a federated identity?",
      "options": [
        "Share identity data with partners by email",
        "Tie login ability to an authorized device",
        "Disable single sign-on for all web services",
        "Use one shared password across all partners"
      ],
      "correct": [
        1
      ],
      "explanation": "The most common way to protect federated identity is to tie login ability to an authorized device. Organizations should also limit which identifying information is shared with partners.",
      "image": null
    },
    {
      "id": 143,
      "module": 23,
      "set": 5,
      "type": "single",
      "question": "Which basic Nmap function searches for different services on a single host?",
      "options": [
        "Classic TCP and UDP port sweeping",
        "Remote OS identification",
        "Classic TCP and UDP port scanning",
        "Layer 3 protocol scanning"
      ],
      "correct": [
        2
      ],
      "explanation": "A classic port scan looks for different services on one host. A port sweep looks for the same service on many hosts.",
      "image": null
    },
    {
      "id": 144,
      "module": 23,
      "set": 5,
      "type": "single",
      "question": "Which Nmap feature can mask the source of a scan by using other hosts on the same LAN as the target?",
      "options": [
        "Decoy hosts",
        "OS fingerprinting",
        "Stealth port sweeps",
        "Protocol scanning"
      ],
      "correct": [
        0
      ],
      "explanation": "Nmap can use decoy hosts on the same LAN as the target to hide the real source of the scan. OS fingerprinting identifies the remote operating system instead.",
      "image": null
    },
    {
      "id": 145,
      "module": 12,
      "set": 5,
      "type": "single",
      "question": "Which wireless standard was the industry's response to WEP weaknesses and added message integrity checks and TKIP?",
      "options": [
        "WPA2",
        "WPS",
        "WPA3",
        "WPA"
      ],
      "correct": [
        3
      ],
      "explanation": "WPA replaced WEP, added message integrity checks (MIC) and used TKIP to manage and change encryption keys. WPA2 later made AES mandatory and replaced TKIP with CCMP.",
      "image": null
    },
    {
      "id": 146,
      "module": 12,
      "set": 5,
      "type": "single",
      "question": "Why should Wi-Fi Protected Setup (WPS) be disabled on a wireless router?",
      "options": [
        "It forces the use of WEP encryption",
        "Its PIN can be brute-forced",
        "It supports only 64-bit encryption keys",
        "It turns off MAC address filtering"
      ],
      "correct": [
        1
      ],
      "explanation": "WPS connects devices with a PIN, and that PIN can be found by brute force. For this reason WPS should not be used and should be disabled.",
      "image": null
    },
    {
      "id": 147,
      "module": 24,
      "set": 5,
      "type": "single",
      "question": "What is the main purpose of a threat intelligence platform (TIP)?",
      "options": [
        "Automatically patch endpoints when new IOCs appear",
        "Replace perimeter firewalls with cloud filtering",
        "Centralize threat data from many sources and formats",
        "Assign CVE identifiers to newly found vulnerabilities"
      ],
      "correct": [
        2
      ],
      "explanation": "A TIP centralizes threat data from many sources and formats, then presents it in a usable way. CVE identifiers are managed by MITRE, not by a TIP.",
      "image": null
    },
    {
      "id": 148,
      "module": 24,
      "set": 5,
      "type": "single",
      "question": "An organization wants to collect attack information from a honeypot without risking its production network. What is a recommended approach?",
      "options": [
        "Run the honeypot on a domain controller",
        "Place the honeypot inside the data center core",
        "Connect the honeypot to the HR network",
        "Host the honeypot in the cloud"
      ],
      "correct": [
        3
      ],
      "explanation": "Placing a honeypot in the cloud isolates it from production networks, which makes it a safer way to gather threat intelligence.",
      "image": null
    },
    {
      "id": 149,
      "module": 1,
      "set": 5,
      "type": "single",
      "question": "A criminal phones employees and uses voice communication to persuade them to read out their credit card details. What is this attack called?",
      "options": [
        "Whaling",
        "Pharming",
        "Smishing",
        "Vishing"
      ],
      "correct": [
        3
      ],
      "explanation": "Vishing uses voice communication technology to trick users into revealing information. Smishing uses text messages, and whaling targets high-profile individuals.",
      "image": null
    },
    {
      "id": 150,
      "module": 1,
      "set": 5,
      "type": "single",
      "question": "An attacker sends a customized email to one specific employee, using details about that person's interests and work projects. Which attack is this?",
      "options": [
        "Spear phishing",
        "Pharming",
        "Watering hole attack",
        "Vishing"
      ],
      "correct": [
        0
      ],
      "explanation": "Spear phishing is a highly targeted attack that sends customized emails to a specific person based on what the attacker knows about them. Whaling is a form of it aimed at senior executives and other high-profile targets.",
      "image": null
    },
    {
      "id": 151,
      "module": 2,
      "set": 6,
      "type": "single",
      "question": "Which of the following is an example of an indicator of compromise (IOC)?",
      "options": [
        "The long-term goals of a threat actor group",
        "IP addresses of servers used in an attack",
        "The motivation behind a ransomware campaign",
        "The strategy an attacker plans to use next"
      ],
      "correct": [
        1
      ],
      "explanation": "IOCs include features of malware files, IP addresses of attack servers, filenames and changes made to end system software. Motivation and strategy are what indicators of attack (IOA) focus on.",
      "image": null
    },
    {
      "id": 152,
      "module": 2,
      "set": 6,
      "type": "single",
      "question": "Why can indicators of attack (IOA) help an organization take a more proactive security approach?",
      "options": [
        "They list known malware filenames and hashes",
        "They target the attacker's strategy, not one threat",
        "They record every packet crossing the network",
        "They block known malicious IP addresses automatically"
      ],
      "correct": [
        1
      ],
      "explanation": "IOAs deal with the strategies attackers use, so defending against a strategy can stop future attacks that use the same or similar methods.",
      "image": null
    },
    {
      "id": 153,
      "module": 17,
      "set": 6,
      "type": "single",
      "question": "A cloud customer wants to bring VM sprawl under control. Which measure is recommended?",
      "options": [
        "Log and audit cloud resource usage",
        "Give every VM its own public IP address",
        "Clone each VM before deploying it",
        "Disable antivirus on idle VMs to save resources"
      ],
      "correct": [
        0
      ],
      "explanation": "Logging the use of cloud resources, monitoring running VMs and auditing actual usage helps an organization manage and protect only the VMs it needs.",
      "image": null
    },
    {
      "id": 154,
      "module": 17,
      "set": 6,
      "type": "single",
      "question": "When protecting cloud VMs, which measure means choosing a subnet for each instance so that it has only the access to the outside world that it needs?",
      "options": [
        "Disabling unneeded ports",
        "Enforcing account policies",
        "Installing host-based IPS",
        "Planning subnet placement"
      ],
      "correct": [
        3
      ],
      "explanation": "Planning subnet placement means choosing each instance's subnet so it has only necessary outside access. Disabling unneeded ports and services reduces exposure in a different way.",
      "image": null
    },
    {
      "id": 155,
      "module": 13,
      "set": 6,
      "type": "single",
      "question": "Which remote access authentication protocol sends the username and password to the server in plaintext?",
      "options": [
        "PAP",
        "CHAP",
        "EAP",
        "TACACS+"
      ],
      "correct": [
        0
      ],
      "explanation": "PAP sends the username and password in plaintext. CHAP uses a one-way hash instead, and TACACS+ encrypts the whole packet body.",
      "image": null
    },
    {
      "id": 156,
      "module": 13,
      "set": 6,
      "type": "single",
      "question": "In which authentication method is the client's password sent as a hash and only the authentication server needs a certificate?",
      "options": [
        "PAP",
        "EAP",
        "Kerberos",
        "RADIUS"
      ],
      "correct": [
        1
      ],
      "explanation": "With EAP, the client's password is sent to the authentication server as a hash, and the server has a certificate while the client does not need one.",
      "image": null
    },
    {
      "id": 157,
      "module": 8,
      "set": 6,
      "type": "single",
      "question": "Which command removes a package by name on an Arch Linux system?",
      "options": [
        "pacman -S",
        "pacman -Syy",
        "apt remove",
        "pacman -Rs"
      ],
      "correct": [
        3
      ],
      "explanation": "On Arch Linux, pacman -Rs removes a package. apt remove does the same job on Debian/Ubuntu, and pacman -S installs a package.",
      "image": null
    },
    {
      "id": 158,
      "module": 8,
      "set": 6,
      "type": "single",
      "question": "Which Debian/Ubuntu command does the same job as pacman -Syy on Arch Linux?",
      "options": [
        "apt install",
        "apt-get update",
        "apt-get upgrade",
        "apt remove"
      ],
      "correct": [
        1
      ],
      "explanation": "pacman -Syy updates the local package database, which matches apt-get update. apt-get upgrade matches pacman -Syu.",
      "image": null
    },
    {
      "id": 159,
      "module": 24,
      "set": 6,
      "type": "single",
      "question": "Which threat intelligence sharing standard is a set of specifications for exchanging cyber threat information and has absorbed the CybOX standard?",
      "options": [
        "TAXII",
        "MISP",
        "STIX",
        "CVE"
      ],
      "correct": [
        2
      ],
      "explanation": "STIX is a set of specifications for exchanging cyber threat information, and CybOX has been incorporated into it. TAXII is the HTTPS-based protocol designed to carry STIX.",
      "image": null
    },
    {
      "id": 160,
      "module": 24,
      "set": 6,
      "type": "single",
      "question": "Which open-source platform, supported by the European Union, allows automated sharing of IOCs for newly discovered threats?",
      "options": [
        "MISP",
        "CybOX",
        "TAXII",
        "NVD"
      ],
      "correct": [
        0
      ],
      "explanation": "MISP (Malware Information Sharing Platform) is an open-source platform for sharing IOCs, supported by the EU and used by thousands of organizations. It can export data in STIX and other formats.",
      "image": null
    },
    {
      "id": 161,
      "module": 1,
      "set": 6,
      "type": "single",
      "question": "A person in a cafe receives unsolicited shocking images on their phone from a nearby attacker over Bluetooth. Which attack is this?",
      "options": [
        "Bluesnarfing",
        "Bluejacking",
        "Evil twin",
        "RF jamming"
      ],
      "correct": [
        1
      ],
      "explanation": "Bluejacking uses Bluetooth to send unauthorized messages or images to another device. Bluesnarfing copies data such as contacts and emails from the device.",
      "image": null
    },
    {
      "id": 162,
      "module": 1,
      "set": 6,
      "type": "single",
      "question": "For an RF jamming attack to succeed, which characteristics of the jammer must match those of the target device?",
      "options": [
        "SSID, channel, and MAC address",
        "IP address, subnet mask, and gateway",
        "Encryption type, key length, and PIN",
        "Frequency, modulation, and power"
      ],
      "correct": [
        3
      ],
      "explanation": "To jam a signal, the jammer's frequency, modulation and power must equal those of the device being disrupted.",
      "image": null
    },
    {
      "id": 163,
      "module": 27,
      "set": 6,
      "type": "single",
      "question": "A company deliberately interrupts services during a simulated incident to verify that every part of its recovery plan works. Which exercise type is this?",
      "options": [
        "Tabletop exercise",
        "Functional test",
        "Operational exercise",
        "Structured walkthrough review"
      ],
      "correct": [
        2
      ],
      "explanation": "Full operational exercises, or simulations, interrupt services to verify that all parts of a plan are in place. Tabletop exercises only discuss the scenario.",
      "image": null
    },
    {
      "id": 164,
      "module": 27,
      "set": 6,
      "type": "single",
      "question": "A team tests only certain parts of its recovery plan to see how well they work and how prepared staff are. Which exercise type is this?",
      "options": [
        "Functional test",
        "Tabletop exercise",
        "Operational exercise",
        "Red team exercise"
      ],
      "correct": [
        0
      ],
      "explanation": "A functional test checks certain aspects of a plan and how prepared personnel are. It goes further than a tabletop discussion but does not interrupt services like a full operational exercise.",
      "image": null
    },
    {
      "id": 165,
      "module": 25,
      "set": 6,
      "type": "single",
      "question": "A patch server scans network segments for devices that need patches and installs them on the clients. Which technique is this?",
      "options": [
        "Agent-based patching",
        "Passive network monitoring",
        "Agentless scanning",
        "Manual patch distribution"
      ],
      "correct": [
        2
      ],
      "explanation": "In agentless scanning, the server scans the network and patches the devices it finds. Only devices on scanned segments can be reached, which is a problem for mobile devices that move between networks.",
      "image": null
    },
    {
      "id": 166,
      "module": 25,
      "set": 6,
      "type": "single",
      "question": "Passive network monitoring finds devices that need patching by watching network traffic. When is this approach effective?",
      "options": [
        "Only when every host runs a locally installed patch agent",
        "Only for software that reports its version in traffic",
        "Only for devices on one scanned subnet",
        "Only when hosts use encrypted protocols"
      ],
      "correct": [
        1
      ],
      "explanation": "Passive network monitoring finds unpatched devices from their traffic, so it works only for software that includes version information in that traffic.",
      "image": null
    },
    {
      "id": 167,
      "module": 1,
      "set": 6,
      "type": "single",
      "question": "An attacker offers employees a free gift card in exchange for their network login details. Which social engineering technique is this?",
      "options": [
        "Pretexting",
        "Tailgating",
        "Quid pro quo",
        "Identity fraud"
      ],
      "correct": [
        2
      ],
      "explanation": "Quid pro quo (something for something) asks for personal information in exchange for something, such as a gift. Pretexting relies on a made-up story or lie instead.",
      "image": null
    },
    {
      "id": 168,
      "module": 1,
      "set": 6,
      "type": "single",
      "question": "Which physical control helps prevent piggybacking and tailgating into a secure area?",
      "options": [
        "A CCTV recording archive",
        "Security awareness posters",
        "A badge printer at reception",
        "A mantrap"
      ],
      "correct": [
        3
      ],
      "explanation": "A mantrap makes people go through an outer door that must close before the inner door opens, which stops someone from following an authorized person inside.",
      "image": null
    },
    {
      "id": 169,
      "module": 9,
      "set": 6,
      "type": "single",
      "question": "An antimalware product flags a program because of suspicious actions it performs at runtime, even though no known signature matches. Which detection approach is this?",
      "options": [
        "Signature-based",
        "Heuristics-based",
        "Policy-based",
        "Behavior-based"
      ],
      "correct": [
        3
      ],
      "explanation": "Behavior-based detection analyzes suspicious behavior. Signature-based detection matches characteristics of known malware files, and heuristics-based detection looks for general features shared by many types of malware.",
      "image": null
    },
    {
      "id": 170,
      "module": 9,
      "set": 6,
      "type": "single",
      "question": "What does a host-based firewall do on the host where it is installed?",
      "options": [
        "Restricts connections to those the host initiated",
        "Encrypts all files stored on the host's local disk",
        "Scans email attachments on the mail server",
        "Assigns IP addresses to the host's interfaces automatically"
      ],
      "correct": [
        0
      ],
      "explanation": "A host-based firewall is software on the host that restricts incoming and outgoing connections to those initiated by that host. Some firewall software can also stop an infected host from spreading malware.",
      "image": null
    },
    {
      "id": 171,
      "module": 20,
      "set": 6,
      "type": "single",
      "question": "An analyst wants to find hosts that may have visited dangerous websites and spot DNS data exfiltration or C2 connections. Which logs are especially useful?",
      "options": [
        "DHCP lease logs",
        "DNS proxy server logs",
        "Switch port status logs",
        "NTP synchronization logs"
      ],
      "correct": [
        1
      ],
      "explanation": "DNS proxy logs record all DNS queries and responses. They help identify hosts that visited dangerous sites, DNS exfiltration and connections to command-and-control servers.",
      "image": null
    },
    {
      "id": 172,
      "module": 20,
      "set": 6,
      "type": "single",
      "question": "Which Cisco content filtering appliance acts as a web proxy and logs all inbound and outbound HTTP transaction information?",
      "options": [
        "Cisco ESA",
        "Cisco ASA",
        "Cisco WSA",
        "Cisco Umbrella"
      ],
      "correct": [
        2
      ],
      "explanation": "The Cisco Web Security Appliance (WSA) acts as a web proxy and logs all HTTP transactions. The ESA handles email, and Umbrella is a hosted DNS service.",
      "image": null
    },
    {
      "id": 173,
      "module": 17,
      "set": 6,
      "type": "single",
      "question": "Where is software built, tested, and debugged under less restrictive settings and a lower security level than the live system?",
      "options": [
        "Production environment",
        "Staging environment",
        "Development environment",
        "Disaster recovery hot site"
      ],
      "correct": [
        2
      ],
      "explanation": "The development environment is less restrictive than the live environment and has a lower security level. The staging environment should closely match production.",
      "image": null
    },
    {
      "id": 174,
      "module": 17,
      "set": 6,
      "type": "single",
      "question": "An organization wants to automate the creation, updating, and removal of software in the cloud. What can it use?",
      "options": [
        "A self-service portal",
        "A staging environment",
        "A version control system",
        "A sandbox environment"
      ],
      "correct": [
        0
      ],
      "explanation": "A self-service portal can automate software provisioning (creation or updating) and deprovisioning (removal). Version control only tracks changes to the code.",
      "image": null
    },
    {
      "id": 175,
      "module": 12,
      "set": 6,
      "type": "single",
      "question": "A data center keeps one spare server, one spare power supply, one spare switch and one spare router ready to come online if the main one fails. Which availability design is this?",
      "options": [
        "Clustering",
        "N+1 redundancy",
        "Standardized systems",
        "Five nines availability"
      ],
      "correct": [
        1
      ],
      "explanation": "N+1 redundancy means every component (N) has at least one standby backup (+1), like a car with four tires and a spare. It improves availability but is not a fully redundant system.",
      "image": null
    },
    {
      "id": 176,
      "module": 12,
      "set": 6,
      "type": "single",
      "question": "Several servers are grouped so they appear to users as one service, and if one fails the others take over. Which high-availability measure is this?",
      "options": [
        "Standardized systems",
        "Clustering",
        "N+1 redundancy",
        "Shared component systems"
      ],
      "correct": [
        1
      ],
      "explanation": "Clustering groups multiple devices so they look like a single entity, and the remaining devices step in if one fails. N+1 instead keeps one standby backup for each component.",
      "image": null
    },
    {
      "id": 177,
      "module": 11,
      "set": 6,
      "type": "single",
      "question": "Which analogy describes defense-in-depth where a threat actor must penetrate every layer, one after another, before reaching the target data?",
      "options": [
        "Security artichoke",
        "Castle wall",
        "Swiss cheese model",
        "Security onion"
      ],
      "correct": [
        3
      ],
      "explanation": "In the security onion analogy, the attacker must peel away the defenses layer by layer. The security artichoke reflects borderless networks, where removing only some leaves is enough.",
      "image": null
    },
    {
      "id": 178,
      "module": 11,
      "set": 6,
      "type": "single",
      "question": "Which defense-in-depth strategy requires that protection layers be different, so that a technique that breaks one layer does not work on the others?",
      "options": [
        "Diversity",
        "Layering",
        "Obscurity",
        "Simplicity"
      ],
      "correct": [
        0
      ],
      "explanation": "Diversity means using different defense layers, so a successful technique against one layer does not compromise them all. Layering only means having multiple layers, which may be identical.",
      "image": null
    },
    {
      "id": 179,
      "module": 6,
      "set": 6,
      "type": "single",
      "question": "Which of the following is NOT one of the seven fields NetFlow uses to identify a packet flow?",
      "options": [
        "Type of Service (ToS) marking",
        "Destination MAC address",
        "Layer 3 protocol type",
        "Source port number"
      ],
      "correct": [
        1
      ],
      "explanation": "NetFlow uses source and destination IP addresses, source and destination ports, Layer 3 protocol type, ToS marking and input logical interface. MAC addresses are not among them.",
      "image": null
    },
    {
      "id": 180,
      "module": 6,
      "set": 6,
      "type": "single",
      "question": "A switch makes duplicate copies of traffic passing through it and sends them out a port where an IDS is attached. What is this feature called?",
      "options": [
        "Syslog forwarding",
        "NetFlow",
        "Port security",
        "Port mirroring"
      ],
      "correct": [
        3
      ],
      "explanation": "Port mirroring copies traffic passing through a switch to a port with a network monitor attached, while the original traffic is forwarded normally. NetFlow only collects flow statistics.",
      "image": null
    }
  ]
};
/* наши вопросы, составлены по конспектам курса */
window.ENOTO=[
 {
  "id": "o1",
  "module": 1,
  "set": 1,
  "type": "single",
  "question": "An employee holds the door open for a stranger carrying boxes, and the stranger enters a badge-only area without a badge. Which technique did the stranger use?",
  "options": [
   "Tailgating",
   "Shoulder surfing",
   "Dumpster diving",
   "Pretexting"
  ],
  "correct": [
   0
  ],
  "explanation": "Tailgating means following an authorized person into a secure area. Shoulder surfing is watching someone enter a PIN or password, and pretexting relies on a made-up story.",
  "image": null
 },
 {
  "id": "o2",
  "module": 1,
  "set": 2,
  "type": "single",
  "question": "An attacker infects a news website that employees of one company visit every morning. Which attack is this?",
  "options": [
   "Watering hole attack",
   "Typosquatting",
   "Spear phishing",
   "Domain hijacking"
  ],
  "correct": [
   0
  ],
  "explanation": "In a watering hole attack, the attacker compromises a site that the victims already visit often. Typosquatting uses a fake site with a misspelled address instead.",
  "image": null
 },
 {
  "id": "o3",
  "module": 1,
  "set": 3,
  "type": "single",
  "question": "A logged-in user opens a malicious page, and the browser silently sends an unwanted command to a site that trusts this user. Which attack is this?",
  "options": [
   "Cross-site request forgery",
   "Cross-site scripting",
   "SQL injection",
   "Directory traversal"
  ],
  "correct": [
   0
  ],
  "explanation": "CSRF abuses the trust a site has in the user's browser by sending unauthorized commands from it. XSS runs a malicious script in the victim's browser, often to steal cookies.",
  "image": null
 },
 {
  "id": "o4",
  "module": 1,
  "set": 4,
  "type": "single",
  "question": "An attacker captures a valid login transmission and sends it again later to gain access. Which attack is this?",
  "options": [
   "Replay attack",
   "Race condition attack",
   "Buffer overflow",
   "Pharming"
  ],
  "correct": [
   0
  ],
  "explanation": "In a replay attack, a valid transmission is repeated or delayed. A race condition forces a system to perform two operations at the same time.",
  "image": null
 },
 {
  "id": "o5",
  "module": 2,
  "set": 5,
  "type": "single",
  "question": "A company decides that fixing a minor weakness would cost more than the possible damage, so it takes no action. Which risk management strategy is this?",
  "options": [
   "Risk acceptance",
   "Risk avoidance",
   "Risk transfer",
   "Risk reduction"
  ],
  "correct": [
   0
  ],
  "explanation": "Risk acceptance is used when the cost of the options outweighs the cost of the risk itself. Risk avoidance would eliminate the activity or device that creates the danger.",
  "image": null
 },
 {
  "id": "o6",
  "module": 2,
  "set": 6,
  "type": "single",
  "question": "Which term describes the total sum of the vulnerabilities in a system that are accessible to an attacker?",
  "options": [
   "Attack surface",
   "Attack vector",
   "Exploit",
   "Threat"
  ],
  "correct": [
   0
  ],
  "explanation": "The attack surface is the sum of all accessible vulnerabilities. An attack vector is one path by which a threat actor can reach a server, host, or network.",
  "image": null
 },
 {
  "id": "o7",
  "module": 2,
  "set": 1,
  "type": "single",
  "question": "A threat actor already has a standard user account on a server and uses a flaw to gain more privileges on it. Which type of exploit is this?",
  "options": [
   "Local exploit",
   "Remote exploit",
   "Zero-day exploit",
   "Network exploit"
  ],
  "correct": [
   0
  ],
  "explanation": "A local exploit requires that the threat actor already has some user or administrative access to the system. A remote exploit works over the network without any prior access.",
  "image": null
 },
 {
  "id": "o8",
  "module": 2,
  "set": 2,
  "type": "single",
  "question": "What is the most common vector for data loss in an organization?",
  "options": [
   "Email and social networking",
   "Hard copy documents",
   "Removable media",
   "Unencrypted laptops"
  ],
  "correct": [
   0
  ],
  "explanation": "Intercepted email and instant messages are the most common vector for data loss. Hard copies, removable media, and unencrypted devices are other vectors.",
  "image": null
 },
 {
  "id": "o9",
  "module": 2,
  "set": 3,
  "type": "single",
  "question": "A person breaks into a system without permission and then publicly discloses the flaw, with no wish for personal gain. Which type of hacker is this?",
  "options": [
   "Grey hat",
   "White hat",
   "Black hat",
   "Script kiddie"
  ],
  "correct": [
   0
  ],
  "explanation": "Grey hat hackers commit crimes or do unethical things, but not for personal gain. White hats work with permission, and black hats act for personal gain or malicious reasons.",
  "image": null
 },
 {
  "id": "o10",
  "module": 2,
  "set": 4,
  "type": "single",
  "question": "Who discovers exploits and reports them to vendors, sometimes for prizes or rewards?",
  "options": [
   "Vulnerability brokers",
   "Hacktivists",
   "Cybercriminals",
   "State-sponsored hackers"
  ],
  "correct": [
   0
  ],
  "explanation": "Vulnerability brokers find exploits and report them to vendors for rewards. Hacktivists protest against political and social ideas.",
  "image": null
 },
 {
  "id": "o11",
  "module": 2,
  "set": 5,
  "type": "single",
  "question": "Why can an internal threat cause greater damage than an external one?",
  "options": [
   "The person already has access inside the network",
   "The person always has better hacking tools",
   "External attackers can never pass a firewall",
   "Internal traffic is always encrypted"
  ],
  "correct": [
   0
  ],
  "explanation": "Internal users have direct access to the building and its devices, and they often know the network and its confidential data. External attackers must first find a way in.",
  "image": null
 },
 {
  "id": "o12",
  "module": 2,
  "set": 6,
  "type": "single",
  "question": "What is an exploit?",
  "options": [
   "A mechanism used to leverage a vulnerability",
   "A weakness in a system or its design",
   "A potential danger to an asset",
   "The likelihood of an undesirable consequence"
  ],
  "correct": [
   0
  ],
  "explanation": "An exploit is the mechanism that takes advantage of a vulnerability to compromise an asset. A weakness is a vulnerability, a potential danger is a threat, and likelihood relates to risk.",
  "image": null
 },
 {
  "id": "o13",
  "module": 2,
  "set": 1,
  "type": "single",
  "question": "What should an organization do with confidential hard copy documents that it no longer needs?",
  "options": [
   "Shred them",
   "Store them in the lobby archive",
   "Recycle them unchanged",
   "Photocopy them before disposal"
  ],
  "correct": [
   0
  ],
  "explanation": "Confidential paper should be shredded when it is no longer required. Otherwise someone can retrieve it from the trash and gain access to valuable information.",
  "image": null
 },
 {
  "id": "o14",
  "module": 3,
  "set": 2,
  "type": "single",
  "question": "A threat actor sends ICMP echo requests with the victim's address as the source, and many hosts send their replies to the victim. Which technique is this?",
  "options": [
   "Amplification and reflection",
   "TCP session hijacking",
   "Non-blind spoofing",
   "Port scanning"
  ],
  "correct": [
   0
  ],
  "explanation": "In a Smurf attack, the hosts reflect the replies to the spoofed source address, which floods the victim. TCP session hijacking takes over an existing connection.",
  "image": null
 },
 {
  "id": "o15",
  "module": 3,
  "set": 3,
  "type": "single",
  "question": "A server's memory fills with half-open connections because the final step of the handshake never arrives. Which attack is this?",
  "options": [
   "TCP SYN flood",
   "TCP reset attack",
   "UDP flood",
   "ICMP redirect attack"
  ],
  "correct": [
   0
  ],
  "explanation": "A SYN flood sends many SYN requests with spoofed sources and never completes the three-way handshake. A TCP reset attack ends connections that already exist.",
  "image": null
 },
 {
  "id": "o16",
  "module": 3,
  "set": 4,
  "type": "single",
  "question": "During a UDP flood, what does the target send back when packets arrive at closed ports?",
  "options": [
   "ICMP port unreachable messages",
   "TCP segments with the RST bit set",
   "DHCP negative acknowledgments",
   "ICMP echo requests"
  ],
  "correct": [
   0
  ],
  "explanation": "A closed UDP port causes an ICMP port unreachable reply. The large volume of packets and replies consumes the bandwidth of the segment, much like a DoS attack.",
  "image": null
 },
 {
  "id": "o17",
  "module": 3,
  "set": 5,
  "type": "single",
  "question": "Which IPv4 weakness allows a threat actor to send packets that appear to come from another host?",
  "options": [
   "IP does not validate the source address",
   "IP numbers every byte it sends",
   "IP requires a three-way handshake",
   "IP encrypts only the header"
  ],
  "correct": [
   0
  ],
  "explanation": "IP does not check whether the source address in a packet really belongs to the sender. This makes address spoofing possible. Handshakes and byte numbering belong to TCP.",
  "image": null
 },
 {
  "id": "o18",
  "module": 4,
  "set": 6,
  "type": "single",
  "question": "A host sends an ARP reply that nobody requested to announce its IP and MAC address. What is this message called?",
  "options": [
   "Gratuitous ARP",
   "ARP request",
   "Proxy DNS reply",
   "DHCPOFFER"
  ],
  "correct": [
   0
  ],
  "explanation": "A gratuitous ARP is an unsolicited reply. Any client can send one, so attackers use it to poison ARP caches. An ARP request asks for an unknown MAC address.",
  "image": null
 },
 {
  "id": "o19",
  "module": 4,
  "set": 1,
  "type": "single",
  "question": "Malware hides stolen data in long, encoded subdomain labels of DNS queries. Which technique is this?",
  "options": [
   "DNS tunneling",
   "Fast flux",
   "DNS cache poisoning",
   "Domain shadowing"
  ],
  "correct": [
   0
  ],
  "explanation": "DNS tunneling places non-DNS traffic, such as encoded data chunks, inside DNS queries. Longer-than-average queries are a sign of it. Fast flux rapidly changes IP addresses.",
  "image": null
 },
 {
  "id": "o20",
  "module": 4,
  "set": 2,
  "type": "single",
  "question": "A malicious script is saved in a forum comment and runs in the browser of every visitor who opens the page. Which attack is this?",
  "options": [
   "Stored XSS",
   "Reflected XSS",
   "SQL injection",
   "Malicious iFrame"
  ],
  "correct": [
   0
  ],
  "explanation": "Stored (persistent) XSS is saved on the server and is received by all visitors of the infected page. Reflected XSS affects only a victim who clicks a malicious link.",
  "image": null
 },
 {
  "id": "o21",
  "module": 4,
  "set": 3,
  "type": "single",
  "question": "Malware computes a long list of random domain names and tries each one until it reaches its control server. Which technique does it use?",
  "options": [
   "Domain generation algorithm",
   "Double IP flux",
   "Domain shadowing",
   "HTTP 302 cushioning"
  ],
  "correct": [
   0
  ],
  "explanation": "A DGA randomly generates domain names that can be used as rendezvous points to command and control servers. Domain shadowing creates subdomains under a legitimate parent domain.",
  "image": null
 },
 {
  "id": "o22",
  "module": 4,
  "set": 4,
  "type": "single",
  "question": "Which worm mitigation phase involves patching systems that are not yet infected?",
  "options": [
   "Inoculation",
   "Containment",
   "Quarantine",
   "Treatment"
  ],
  "correct": [
   0
  ],
  "explanation": "Inoculation patches uninfected systems and usually runs in parallel with or after containment. Quarantine isolates infected machines, and treatment disinfects them.",
  "image": null
 },
 {
  "id": "o23",
  "module": 4,
  "set": 5,
  "type": "single",
  "question": "An email uses characters that look almost identical to those in a real company's web address. What are these characters called?",
  "options": [
   "Homoglyphs",
   "Hashes",
   "Cookies",
   "Wildcards"
  ],
  "correct": [
   0
  ],
  "explanation": "Homoglyphs are text characters that are very similar or identical in appearance, which makes a fake address hard to notice. Attackers use them in phishing emails.",
  "image": null
 },
 {
  "id": "o24",
  "module": 4,
  "set": 6,
  "type": "single",
  "question": "Which switch feature validates IP-to-MAC bindings in ARP packets and so mitigates ARP poisoning?",
  "options": [
   "Dynamic ARP Inspection",
   "IP Source Guard",
   "Port security",
   "DHCP relay"
  ],
  "correct": [
   0
  ],
  "explanation": "DAI checks ARP packets and drops invalid IP-to-MAC bindings. IP Source Guard drops packets with a spoofed source address, and port security limits MAC addresses on a port.",
  "image": null
 },
 {
  "id": "o25",
  "module": 5,
  "set": 1,
  "type": "single",
  "question": "Which media access method do 802.11 WLANs use?",
  "options": [
   "CSMA/CA",
   "CSMA/CD",
   "Token passing",
   "Full-duplex switching"
  ],
  "correct": [
   0
  ],
  "explanation": "WLANs are half-duplex shared media, so clients cannot detect collisions while sending and must avoid them with CSMA/CA. CSMA/CD was used in wired Ethernet.",
  "image": null
 },
 {
  "id": "o26",
  "module": 5,
  "set": 2,
  "type": "single",
  "question": "A cafe attacker sets up an AP with the same SSID as the cafe and a stronger signal. What will nearby devices probably connect to?",
  "options": [
   "The evil twin AP",
   "The wireless controller",
   "The lightweight AP",
   "The RADIUS server"
  ],
  "correct": [
   0
  ],
  "explanation": "An evil twin AP copies a legitimate SSID, and clients tend to choose the stronger signal. A captive portal or public Wi-Fi makes this attack especially easy.",
  "image": null
 },
 {
  "id": "o27",
  "module": 5,
  "set": 3,
  "type": "single",
  "question": "Which security standard disallows outdated legacy protocols and requires the use of Protected Management Frames?",
  "options": [
   "WPA3",
   "WPA2",
   "WPA",
   "WEP"
  ],
  "correct": [
   0
  ],
  "explanation": "WPA3 devices use the latest security methods, disallow legacy protocols, and require PMF. WPA2 uses AES but does not require PMF, and WEP should never be used.",
  "image": null
 },
 {
  "id": "o28",
  "module": 5,
  "set": 4,
  "type": "single",
  "question": "In a network with a WLC, what is the role of a lightweight AP?",
  "options": [
   "It forwards data between the WLAN and the controller",
   "It makes all security policy decisions itself",
   "It authenticates users from a local database",
   "It assigns public IP addresses to clients"
  ],
  "correct": [
   0
  ],
  "explanation": "LWAPs only forward data between the wireless LAN and the WLC. Management functions, such as SSID definition and authentication, are centralized on the controller.",
  "image": null
 },
 {
  "id": "o29",
  "module": 6,
  "set": 5,
  "type": "single",
  "question": "A company places its public web server in a separate network so that a compromise of the server does not expose internal hosts. What is this network called?",
  "options": [
   "DMZ",
   "VLAN trunk",
   "Self zone",
   "Extranet tunnel"
  ],
  "correct": [
   0
  ],
  "explanation": "A DMZ holds servers that outside users may reach. Traffic from the DMZ to the inside network is usually blocked, so a hacked public server cannot reach private hosts.",
  "image": null
 },
 {
  "id": "o30",
  "module": 6,
  "set": 6,
  "type": "single",
  "question": "Which device detects malicious traffic and sends alerts, but does not affect network latency because it works on copied traffic?",
  "options": [
   "IDS",
   "IPS",
   "Stateful firewall",
   "Proxy server"
  ],
  "correct": [
   0
  ],
  "explanation": "An IDS works offline on a copy of the traffic, so it cannot stop the trigger packet. An IPS is placed inline and can stop it, but it may add latency.",
  "image": null
 },
 {
  "id": "o31",
  "module": 6,
  "set": 1,
  "type": "single",
  "question": "Which type of firewall combines integrated intrusion prevention with application awareness and control?",
  "options": [
   "Next-generation firewall",
   "Packet filtering firewall",
   "Transparent firewall",
   "Stateful firewall"
  ],
  "correct": [
   0
  ],
  "explanation": "An NGFW goes beyond stateful inspection by adding integrated IPS and application control. A packet filtering firewall makes simple decisions from Layer 3 and Layer 4 information.",
  "image": null
 },
 {
  "id": "o32",
  "module": 6,
  "set": 2,
  "type": "single",
  "question": "A managed router notices that an interface has failed and immediately informs the SNMP manager without being asked. Which SNMP message is this?",
  "options": [
   "Trap",
   "Get",
   "Set",
   "MIB"
  ],
  "correct": [
   0
  ],
  "explanation": "A trap is an unsolicited message from the SNMP agent. The manager uses get to read values and set to change them. The MIB is the database of device information.",
  "image": null
 },
 {
  "id": "o33",
  "module": 6,
  "set": 3,
  "type": "single",
  "question": "A remote employee uses client software to connect securely from home to the company network. Which VPN type is this?",
  "options": [
   "Remote-access VPN",
   "Site-to-site VPN",
   "MPLS any-to-any VPN",
   "GRE tunnel between branches"
  ],
  "correct": [
   0
  ],
  "explanation": "A remote-access VPN connects an individual user outside the office. A site-to-site VPN connects entire networks, such as a branch and the headquarters.",
  "image": null
 },
 {
  "id": "o34",
  "module": 6,
  "set": 4,
  "type": "single",
  "question": "Which AAA protocol encrypts the entire body of the packet and is mostly supported by Cisco?",
  "options": [
   "TACACS+",
   "RADIUS",
   "SNMPv1",
   "Syslog"
  ],
  "correct": [
   0
  ],
  "explanation": "TACACS+ encrypts the entire packet body and separates the AAA functions. RADIUS is an open standard that encrypts only the password.",
  "image": null
 },
 {
  "id": "o35",
  "module": 6,
  "set": 5,
  "type": "single",
  "question": "Which Cisco appliance protects against email-borne threats by blocking spam and controlling outbound messages?",
  "options": [
   "ESA",
   "WSA",
   "WLC",
   "AMP cloud"
  ],
  "correct": [
   0
  ],
  "explanation": "The Email Security Appliance (ESA) monitors SMTP traffic and blocks threats. The Web Security Appliance (WSA) controls access to risky websites.",
  "image": null
 },
 {
  "id": "o36",
  "module": 6,
  "set": 6,
  "type": "single",
  "question": "Which protocol keeps device clocks synchronized so that the order of logged events can be determined?",
  "options": [
   "NTP",
   "SNMP",
   "NetFlow",
   "TFTP"
  ],
  "correct": [
   0
  ],
  "explanation": "NTP synchronizes the time on network devices, which is needed to correlate their logs. SNMP manages devices, and NetFlow collects statistics about packet flows.",
  "image": null
 },
 {
  "id": "o37",
  "module": 6,
  "set": 1,
  "type": "single",
  "question": "An IPS signature must examine a sequence of packets over time before it can identify an attack. Which kind of signature pattern is this?",
  "options": [
   "Composite pattern",
   "Atomic pattern",
   "Stateless pattern",
   "Static pattern"
  ],
  "correct": [
   0
  ],
  "explanation": "A composite (stateful) pattern is detected across several packets. An atomic pattern is found in a single packet and does not require state information.",
  "image": null
 },
 {
  "id": "o38",
  "module": 7,
  "set": 2,
  "type": "single",
  "question": "Which component handles all communication between the hardware and the Windows kernel?",
  "options": [
   "HAL",
   "Registry",
   "Winlogon",
   "BCD"
  ],
  "correct": [
   0
  ],
  "explanation": "The hardware abstraction layer (HAL) sits between the hardware and the kernel. The Registry stores settings, and the BCD stores boot configuration data.",
  "image": null
 },
 {
  "id": "o39",
  "module": 7,
  "set": 3,
  "type": "single",
  "question": "An analyst suspects that data is hidden inside an NTFS file. Which command reveals alternate data streams?",
  "options": [
   "dir /r",
   "cd ..",
   "net view",
   "ren"
  ],
  "correct": [
   0
  ],
  "explanation": "The /r switch of dir displays alternate data streams, which a normal directory listing does not show. net view lists the devices on the network.",
  "image": null
 },
 {
  "id": "o40",
  "module": 7,
  "set": 4,
  "type": "single",
  "question": "Which registry hive holds information about the currently logged-in user?",
  "options": [
   "HKEY_CURRENT_USER",
   "HKEY_USERS",
   "HKEY_LOCAL_MACHINE",
   "HKEY_CURRENT_CONFIG"
  ],
  "correct": [
   0
  ],
  "explanation": "HKCU holds data about the current user. HKU covers all user accounts on the host, HKLM is about the system, and HKCC is about the current hardware profile.",
  "image": null
 },
 {
  "id": "o41",
  "module": 7,
  "set": 5,
  "type": "single",
  "question": "An analyst wants to link each TCP connection to the executable and PID that created it. Which command should be run from an administrator prompt?",
  "options": [
   "netstat -abno",
   "nslookup",
   "net use",
   "ipconfig /all"
  ],
  "correct": [
   0
  ],
  "explanation": "netstat -abno shows connections together with the program name and PID. nslookup tests DNS, and net use connects a computer to a shared resource.",
  "image": null
 },
 {
  "id": "o42",
  "module": 7,
  "set": 6,
  "type": "single",
  "question": "Which policy stops brute force login attempts by blocking an account after several wrong passwords?",
  "options": [
   "Account Lockout Policy",
   "Audit Policy",
   "AppLocker policy",
   "Export Policy"
  ],
  "correct": [
   0
  ],
  "explanation": "The Account Lockout Policy blocks an account after a set number of failed logins. An audit policy only records events and does not prevent the attempts.",
  "image": null
 },
 {
  "id": "o43",
  "module": 7,
  "set": 1,
  "type": "single",
  "question": "Which statement describes code that runs in kernel mode?",
  "options": [
   "It has unrestricted access to the hardware",
   "It runs in its own restricted address space",
   "It must request resources through handles only",
   "It is limited to user applications"
  ],
  "correct": [
   0
  ],
  "explanation": "Kernel mode code can execute any CPU command and reference any memory address. User mode applications are restricted and must go through the OS to reach the hardware.",
  "image": null
 },
 {
  "id": "o44",
  "module": 7,
  "set": 2,
  "type": "single",
  "question": "What happens first after a Windows computer is switched on?",
  "options": [
   "POST checks the hardware",
   "Winlogon displays the sign-in screen",
   "The kernel starts the HAL",
   "Services listed in HKLM start"
  ],
  "correct": [
   0
  ],
  "explanation": "The firmware first runs the power-on self-test (POST). The boot manager, the kernel, and finally the services and the sign-in screen follow.",
  "image": null
 },
 {
  "id": "o45",
  "module": 7,
  "set": 3,
  "type": "single",
  "question": "What is the recommended way to do everyday work on a Windows computer?",
  "options": [
   "Log in as a standard user",
   "Log in as Administrator",
   "Use the enabled Guest account",
   "Share one account per office"
  ],
  "correct": [
   0
  ],
  "explanation": "Programs receive the privileges of the logged-in user, so everyday work should be done with a standard account. Run as Administrator raises privileges for one program only.",
  "image": null
 },
 {
  "id": "o46",
  "module": 7,
  "set": 4,
  "type": "single",
  "question": "Which file system is the most common on Windows and supports large files, recovery, and security features?",
  "options": [
   "NTFS",
   "FAT32",
   "EXT",
   "HFS+"
  ],
  "correct": [
   0
  ],
  "explanation": "NTFS supports very large files and provides recovery and security features. FAT32 is simple and widely supported but has size limits. EXT is used with Linux.",
  "image": null
 },
 {
  "id": "o47",
  "module": 7,
  "set": 5,
  "type": "single",
  "question": "A process is running on a Windows host. What is a thread?",
  "options": [
   "A part of the process that can be executed",
   "A program that runs only at start-up",
   "A copy of the registry in memory",
   "A saved image of the whole process"
  ],
  "correct": [
   0
  ],
  "explanation": "A thread is a unit of execution within a process, and every process has at least one. A process is any program that is currently executing.",
  "image": null
 },
 {
  "id": "o48",
  "module": 7,
  "set": 6,
  "type": "single",
  "question": "Which Windows tool lets a user disable programs that start automatically and see the PID of each service?",
  "options": [
   "Task Manager",
   "Event Viewer",
   "Network and Sharing Center",
   "Registry Editor"
  ],
  "correct": [
   0
  ],
  "explanation": "Task Manager has the Startup tab for automatic programs and the Services tab with PIDs. Event Viewer shows logged application, security, and system events.",
  "image": null
 },
 {
  "id": "o49",
  "module": 7,
  "set": 1,
  "type": "single",
  "question": "Why do attackers like to use WMI in Windows networks?",
  "options": [
   "It can manage remote hosts and leaves few traces",
   "It is the only tool that can delete files",
   "It disables the firewall when it starts",
   "It is available only to standard users"
  ],
  "correct": [
   0
  ],
  "explanation": "WMI is a trusted tool for managing remote computers, so its traffic looks normal and leaves little evidence. Access to WMI should therefore be strictly limited.",
  "image": null
 },
 {
  "id": "o50",
  "module": 8,
  "set": 2,
  "type": "single",
  "question": "An analyst needs to find every line with the word \"failed\" in a Linux log file. Which command should be used?",
  "options": [
   "grep",
   "cat",
   "pwd",
   "mv"
  ],
  "correct": [
   0
  ],
  "explanation": "grep searches for strings in files or in the output of other commands. cat displays the whole file, pwd shows the current directory, and mv moves or renames files.",
  "image": null
 },
 {
  "id": "o51",
  "module": 8,
  "set": 3,
  "type": "single",
  "question": "Which octal value sets rw-r----- on a Linux file?",
  "options": [
   "640",
   "750",
   "644",
   "460"
  ],
  "correct": [
   0
  ],
  "explanation": "rw- is 6, r-- is 4, and --- is 0. The value 644 would also let all other users read the file, and 750 would add execute permission.",
  "image": null
 },
 {
  "id": "o52",
  "module": 8,
  "set": 4,
  "type": "single",
  "question": "What is a daemon in Linux?",
  "options": [
   "A background process with no user interaction",
   "A file that stores user passwords",
   "A shell that runs only for root",
   "A type of removable file system"
  ],
  "correct": [
   0
  ],
  "explanation": "A daemon runs in the background without the need for user interaction, for example a service that listens on a port. It is often started when the system boots.",
  "image": null
 },
 {
  "id": "o53",
  "module": 8,
  "set": 5,
  "type": "single",
  "question": "Which statement describes a symbolic link in Linux?",
  "options": [
   "It breaks if the original file is deleted",
   "It survives deletion of the original file",
   "It cannot point to another file system",
   "It always has the same inode as the original"
  ],
  "correct": [
   0
  ],
  "explanation": "A symbolic link only points to the name of the file, so it stops working when the original is deleted. A hard link points to the same data and remains valid.",
  "image": null
 },
 {
  "id": "o54",
  "module": 8,
  "set": 6,
  "type": "single",
  "question": "On an Ubuntu host, which log file contains authentication events, such as failed logins?",
  "options": [
   "/var/log/auth.log",
   "/var/log/dmesg",
   "/var/log/boot.log",
   "/var/log/cron"
  ],
  "correct": [
   0
  ],
  "explanation": "Debian and Ubuntu record authentication events in /var/log/auth.log. RedHat and CentOS use /var/log/secure. dmesg contains messages about hardware and drivers.",
  "image": null
 },
 {
  "id": "o55",
  "module": 8,
  "set": 1,
  "type": "single",
  "question": "Which step is a recommended part of hardening a Linux server?",
  "options": [
   "Disabling root login over SSH",
   "Installing every available package",
   "Using one password on all servers",
   "Replacing SSH with Telnet"
  ],
  "correct": [
   0
  ],
  "explanation": "Hardening includes minimizing installed packages, disabling unused services, and preventing root login over SSH. Telnet should not be used because it sends data in plaintext.",
  "image": null
 },
 {
  "id": "o56",
  "module": 9,
  "set": 2,
  "type": "single",
  "question": "Malware runs from memory by misusing legitimate programs such as PowerShell and leaves no files on the disk. What is it called?",
  "options": [
   "Fileless malware",
   "Rogue antivirus",
   "Boot sector virus",
   "Adware"
  ],
  "correct": [
   0
  ],
  "explanation": "Fileless malware uses legitimate programs to infect a computer, so there is no malicious file to detect. Rogue antivirus tricks users with fake warnings.",
  "image": null
 },
 {
  "id": "o57",
  "module": 9,
  "set": 3,
  "type": "single",
  "question": "Which hardware component must be present for BitLocker to store encryption keys on the motherboard?",
  "options": [
   "TPM",
   "ASIC",
   "NIC",
   "GPU"
  ],
  "correct": [
   0
  ],
  "explanation": "The Trusted Platform Module (TPM) is a chip on the motherboard that stores encryption keys, passwords, and certificates. BitLocker uses it for full drive encryption.",
  "image": null
 },
 {
  "id": "o58",
  "module": 9,
  "set": 4,
  "type": "single",
  "question": "Which list allows only named programs to run on an endpoint and blocks everything else?",
  "options": [
   "Allow list",
   "Block list",
   "Access control entry",
   "Service list"
  ],
  "correct": [
   0
  ],
  "explanation": "An allow list names the programs that may run, so anything else is prevented. A block list names only the programs that are not permitted.",
  "image": null
 },
 {
  "id": "o59",
  "module": 9,
  "set": 5,
  "type": "single",
  "question": "An analyst wants to run a suspicious file and observe its behavior without putting real systems in danger. What should be used?",
  "options": [
   "A sandbox",
   "A block list",
   "A production server",
   "A patch server"
  ],
  "correct": [
   0
  ],
  "explanation": "A sandbox, such as Cuckoo Sandbox or ANY.RUN, executes files in a safe, isolated environment and reports what they do. A block list only prevents known programs from running.",
  "image": null
 },
 {
  "id": "o60",
  "module": 9,
  "set": 6,
  "type": "single",
  "question": "Which macOS feature ensures that only digitally signed and notarized software can be installed?",
  "options": [
   "Gatekeeper",
   "FileVault",
   "XProtect",
   "Find My Mac"
  ],
  "correct": [
   0
  ],
  "explanation": "Gatekeeper checks that software is signed by a developer and notarized by Apple. FileVault encrypts storage, and XProtect is signature-based antimalware.",
  "image": null
 },
 {
  "id": "o61",
  "module": 9,
  "set": 1,
  "type": "single",
  "question": "Which host-based detection approach compares activity with a learned baseline of normal behavior?",
  "options": [
   "Anomaly-based",
   "Signature-based",
   "Policy-based",
   "Port-based"
  ],
  "correct": [
   0
  ],
  "explanation": "Anomaly-based detection reports deviations from a baseline that was learned earlier. Policy-based detection looks for violations of predefined rules.",
  "image": null
 },
 {
  "id": "o62",
  "module": 9,
  "set": 2,
  "type": "single",
  "question": "What must happen before a new patch is deployed across the whole organization?",
  "options": [
   "It must be tested",
   "It must be sent to all users by email",
   "All backups must be deleted",
   "The firewall must be turned off"
  ],
  "correct": [
   0
  ],
  "explanation": "Patches are first tested, because an update can cause problems with existing systems. A patch management tool then lets administrators approve and schedule deployment.",
  "image": null
 },
 {
  "id": "o63",
  "module": 9,
  "set": 3,
  "type": "single",
  "question": "Which solution checks devices so that only authorized and compliant systems can connect to the network?",
  "options": [
   "NAC",
   "ESA",
   "EFS",
   "MRT"
  ],
  "correct": [
   0
  ],
  "explanation": "Network Admission Control (NAC) permits only authorized and compliant systems. The ESA filters email, and EFS encrypts individual files and folders in Windows.",
  "image": null
 },
 {
  "id": "o64",
  "module": 9,
  "set": 4,
  "type": "single",
  "question": "Which SANS attack surface component includes weaknesses in user behavior, such as falling for social engineering?",
  "options": [
   "Human attack surface",
   "Network attack surface",
   "Software attack surface",
   "Physical attack surface"
  ],
  "correct": [
   0
  ],
  "explanation": "SANS describes three components: network, software, and human. The human attack surface covers user behavior, including social engineering and errors.",
  "image": null
 },
 {
  "id": "o65",
  "module": 9,
  "set": 5,
  "type": "single",
  "question": "Which protection monitors and analyzes data on an endpoint continuously and then responds to threats it finds?",
  "options": [
   "EDR",
   "DLP",
   "FDE",
   "UEFI"
  ],
  "correct": [
   0
  ],
  "explanation": "Endpoint detection and response (EDR) continuously collects and analyzes endpoint data and responds to threats. DLP ensures that sensitive data is not lost or misused.",
  "image": null
 },
 {
  "id": "o66",
  "module": 10,
  "set": 6,
  "type": "single",
  "question": "A hospital must make sure that nobody has altered a patient's records. Which principle of the CIA triad is the main concern?",
  "options": [
   "Integrity",
   "Confidentiality",
   "Availability",
   "Authorization"
  ],
  "correct": [
   0
  ],
  "explanation": "Integrity is the accuracy, consistency, and trustworthiness of data. Confidentiality prevents disclosure to unauthorized people, and availability ensures access when needed.",
  "image": null
 },
 {
  "id": "o67",
  "module": 10,
  "set": 1,
  "type": "single",
  "question": "An employee copies a file to a USB drive and carries it to another computer. What is this way of transferring data called?",
  "options": [
   "Sneaker net",
   "Wireless network",
   "Storage area network",
   "Cloud synchronization"
  ],
  "correct": [
   0
  ],
  "explanation": "Sneaker net uses removable media to move data physically from one computer to another. A SAN is a high-speed network that connects servers to storage.",
  "image": null
 },
 {
  "id": "o68",
  "module": 10,
  "set": 2,
  "type": "single",
  "question": "Which three elements make up the safeguards dimension of the cybersecurity cube?",
  "options": [
   "Technology, policy and practices, people",
   "Confidentiality, integrity, availability",
   "In transit, at rest, in process",
   "Input, modification, output"
  ],
  "correct": [
   0
  ],
  "explanation": "Safeguards are technology, policy and practices, and people. The CIA triad forms the principles dimension, and the three data states form another dimension.",
  "image": null
 },
 {
  "id": "o69",
  "module": 10,
  "set": 3,
  "type": "single",
  "question": "Which policy component defines what users can and cannot do with company network resources?",
  "options": [
   "Acceptable use policy",
   "Password policy",
   "Network maintenance policy",
   "Incident handling policy"
  ],
  "correct": [
   0
  ],
  "explanation": "An AUP is one of the most common policy components and defines what is allowed on the network. A maintenance policy covers OS and application update procedures.",
  "image": null
 },
 {
  "id": "o70",
  "module": 10,
  "set": 4,
  "type": "single",
  "question": "Which countermeasures protect the confidentiality of data in transit?",
  "options": [
   "VPNs and SSL",
   "Hashing and redundancy",
   "RAID and backups",
   "Badges and cameras"
  ],
  "correct": [
   0
  ],
  "explanation": "VPNs, SSL, and IPsec encrypt data that travels across a network. Hashing and data redundancy protect integrity in transit instead.",
  "image": null
 },
 {
  "id": "o71",
  "module": 10,
  "set": 5,
  "type": "single",
  "question": "Which technology protects copyrighted material such as music, films, and books?",
  "options": [
   "DRM",
   "IRM",
   "DAS",
   "HMAC"
  ],
  "correct": [
   0
  ],
  "explanation": "Digital rights management (DRM) controls the use of copyrighted material. Information rights management (IRM) protects email and other files inside an organization.",
  "image": null
 },
 {
  "id": "o72",
  "module": 10,
  "set": 6,
  "type": "single",
  "question": "A user enters a wrong value in a form, and the database stores incorrect information. In which data state did the integrity problem begin?",
  "options": [
   "Data in process",
   "Data at rest",
   "Data in transit",
   "Data in backup"
  ],
  "correct": [
   0
  ],
  "explanation": "Data in process is data during input, modification, computation, or output. Protection of integrity starts with the initial input of data.",
  "image": null
 },
 {
  "id": "o73",
  "module": 10,
  "set": 1,
  "type": "single",
  "question": "Which device presents one organization-wide IP address and hides the origin of client requests?",
  "options": [
   "Proxy server",
   "Protocol analyzer",
   "Vulnerability scanner",
   "Network switch"
  ],
  "correct": [
   0
  ],
  "explanation": "A proxy server uses one network address for all requests, so the original requester is hidden. A protocol analyzer collects and examines network traffic.",
  "image": null
 },
 {
  "id": "o74",
  "module": 10,
  "set": 2,
  "type": "single",
  "question": "How do guidelines differ from standards?",
  "options": [
   "Guidelines are suggestions",
   "Guidelines are always mandatory",
   "Guidelines apply only to hardware",
   "Guidelines replace the security policy"
  ],
  "correct": [
   0
  ],
  "explanation": "Guidelines are suggestions on how to do things efficiently and securely. Standards are requirements that ensure consistency across the organization.",
  "image": null
 },
 {
  "id": "o75",
  "module": 11,
  "set": 3,
  "type": "single",
  "question": "Which defense strategy avoids revealing which operating systems, equipment, or software versions an organization uses?",
  "options": [
   "Obscurity",
   "Diversity",
   "Layering",
   "Limiting"
  ],
  "correct": [
   0
  ],
  "explanation": "Obscurity protects by not giving attackers useful information, for example in error messages. Diversity uses different layers of protection.",
  "image": null
 },
 {
  "id": "o76",
  "module": 11,
  "set": 4,
  "type": "single",
  "question": "In a common defense-in-depth design, what is the first line of defense that connects a company to the internet?",
  "options": [
   "Edge router",
   "Internal router",
   "Access switch",
   "Database server"
  ],
  "correct": [
   0
  ],
  "explanation": "The edge router filters traffic first and passes the rest to the firewall, which is the second line of defense. The internal router applies the final filtering.",
  "image": null
 },
 {
  "id": "o77",
  "module": 11,
  "set": 5,
  "type": "single",
  "question": "A company lets staff use personal phones for work and wants IT to enforce settings on them. What does it need?",
  "options": [
   "MDM software",
   "A packet analyzer",
   "A second edge router",
   "A RAID array"
  ],
  "correct": [
   0
  ],
  "explanation": "Mobile device management (MDM) software lets IT enforce settings on devices that connect to the network. A BYOD policy should define the access and safeguards.",
  "image": null
 },
 {
  "id": "o78",
  "module": 11,
  "set": 6,
  "type": "single",
  "question": "In asset classification, what should be determined after the asset categories have been identified?",
  "options": [
   "The owner of each asset",
   "The disposal date of each asset",
   "The price of the next purchase",
   "The color of the asset labels"
  ],
  "correct": [
   0
  ],
  "explanation": "The second step establishes accountability by identifying the owner of all assets. Classification criteria and a classification schema are defined after that.",
  "image": null
 },
 {
  "id": "o79",
  "module": 12,
  "set": 1,
  "type": "single",
  "question": "A biometric reader at a door lets an unauthorized person in. Which type of error is this?",
  "options": [
   "Type II (false acceptance)",
   "Type I (false rejection)",
   "Crossover error",
   "Enrollment error"
  ],
  "correct": [
   0
  ],
  "explanation": "A Type II error accepts someone who should be rejected, and it is the most important error for access control. A Type I error rejects an authorized person.",
  "image": null
 },
 {
  "id": "o80",
  "module": 12,
  "set": 2,
  "type": "single",
  "question": "Lights dim for several minutes because the voltage stays too low. Which power problem is this?",
  "options": [
   "Brownout",
   "Sag",
   "Blackout",
   "Spike"
  ],
  "correct": [
   0
  ],
  "explanation": "A brownout is prolonged low voltage, and a sag is momentary low voltage. A blackout is a complete loss of power, and a spike is momentary high voltage.",
  "image": null
 },
 {
  "id": "o81",
  "module": 12,
  "set": 3,
  "type": "single",
  "question": "Which RAID level offers no fault tolerance, so the loss of one disk destroys the data?",
  "options": [
   "RAID 0",
   "RAID 1",
   "RAID 5",
   "RAID 6"
  ],
  "correct": [
   0
  ],
  "explanation": "RAID 0 uses striping only, so it improves performance but does not survive the failure of a disk. RAID 1 mirrors the data, and RAID 5 and 6 use parity.",
  "image": null
 },
 {
  "id": "o82",
  "module": 12,
  "set": 4,
  "type": "single",
  "question": "Two data centers are far apart and have limited bandwidth, and a small delay between copies is acceptable. Which replication type fits best?",
  "options": [
   "Asynchronous replication",
   "Synchronous replication",
   "Disk mirroring",
   "Real-time clustering"
  ],
  "correct": [
   0
  ],
  "explanation": "Asynchronous replication works in near real time, needs less bandwidth, and allows sites to be farther apart. Synchronous replication needs high bandwidth and low latency.",
  "image": null
 },
 {
  "id": "o83",
  "module": 12,
  "set": 5,
  "type": "single",
  "question": "Which security approach constantly monitors all users on the network, regardless of their status or role?",
  "options": [
   "Zero trust",
   "North-south filtering",
   "Trunking",
   "Port mirroring"
  ],
  "correct": [
   0
  ],
  "explanation": "Zero trust does not automatically trust any user or device inside or outside the network. North-south is a direction of traffic into and out of the network.",
  "image": null
 },
 {
  "id": "o84",
  "module": 12,
  "set": 6,
  "type": "single",
  "question": "An organization deploys a decoy server to attract attackers and record what they do. What is this server called?",
  "options": [
   "Honeypot",
   "Bastion host",
   "DNS sinkhole",
   "Staging server"
  ],
  "correct": [
   0
  ],
  "explanation": "A honeypot is configured to look like a real server so that the activity of attackers can be logged. A DNS sinkhole prevents the resolution of malicious hostnames.",
  "image": null
 },
 {
  "id": "o85",
  "module": 12,
  "set": 1,
  "type": "single",
  "question": "Which secure protocol should replace Telnet for remote management of devices?",
  "options": [
   "SSH",
   "SNMPv1",
   "RIP",
   "TFTP"
  ],
  "correct": [
   0
  ],
  "explanation": "SSH provides an encrypted remote session, while Telnet sends credentials in plaintext. SNMPv1 and TFTP also have no encryption.",
  "image": null
 },
 {
  "id": "o86",
  "module": 12,
  "set": 2,
  "type": "single",
  "question": "An online form accepts an age only between 18 and 99. Which validation rule is this?",
  "options": [
   "Range check",
   "Size check",
   "Format check",
   "Check digit"
  ],
  "correct": [
   0
  ],
  "explanation": "A range check verifies that a value lies between a minimum and a maximum. A format check verifies a pattern, and a size check counts the characters.",
  "image": null
 },
 {
  "id": "o87",
  "module": 13,
  "set": 3,
  "type": "single",
  "question": "The owner of a folder personally decides who can read it. Which access control model is this?",
  "options": [
   "Discretionary access control",
   "Mandatory access control",
   "Role-based access control",
   "Time-based access control"
  ],
  "correct": [
   0
  ],
  "explanation": "In DAC, the data owner controls access, which makes it the least restrictive model. MAC uses labels and clearances, and RBAC is based on job functions.",
  "image": null
 },
 {
  "id": "o88",
  "module": 13,
  "set": 4,
  "type": "single",
  "question": "In AAA, which function determines what an authenticated user is allowed to do?",
  "options": [
   "Authorization",
   "Accounting",
   "Authentication",
   "Identification"
  ],
  "correct": [
   0
  ],
  "explanation": "Authorization decides which resources and operations are available to the user. Authentication proves identity, and accounting records what the user did.",
  "image": null
 },
 {
  "id": "o89",
  "module": 13,
  "set": 5,
  "type": "single",
  "question": "An administrator user belongs to a group with full access to a folder, but an explicit deny is set for this user. What is the result?",
  "options": [
   "Access is denied",
   "Full access is granted",
   "Read-only access is granted",
   "Access is granted for one session"
  ],
  "correct": [
   0
  ],
  "explanation": "An explicit deny overrides every other permission, even for an administrator. Permissions received through a group cannot bypass it.",
  "image": null
 },
 {
  "id": "o90",
  "module": 13,
  "set": 6,
  "type": "single",
  "question": "Which authentication system lets the client and the server verify each other and uses strong encryption?",
  "options": [
   "Kerberos",
   "PAP",
   "Basic authentication",
   "KBA"
  ],
  "correct": [
   0
  ],
  "explanation": "Kerberos uses strong encryption and requires mutual verification of client and server. PAP sends credentials in plaintext, and basic authentication does not encrypt them.",
  "image": null
 },
 {
  "id": "o91",
  "module": 14,
  "set": 1,
  "type": "single",
  "question": "A packet does not match any ACE in an IPv4 ACL. What happens to it?",
  "options": [
   "It is discarded by the implicit deny",
   "It is forwarded by default",
   "It is returned to the sender",
   "It is checked against the list again"
  ],
  "correct": [
   0
  ],
  "explanation": "Every ACL ends with a hidden deny statement that blocks all remaining traffic. For this reason, an ACL needs at least one permit statement.",
  "image": null
 },
 {
  "id": "o92",
  "module": 14,
  "set": 2,
  "type": "single",
  "question": "A packet matches the second ACE of a list that has ten ACEs. What does the router do next?",
  "options": [
   "It applies the action and stops checking",
   "It checks the remaining eight ACEs",
   "It applies the action of the last ACE",
   "It waits for a matching reply packet"
  ],
  "correct": [
   0
  ],
  "explanation": "ACEs are processed from the top down, and processing stops at the first match. This is why specific statements should come before generic ones.",
  "image": null
 },
 {
  "id": "o93",
  "module": 14,
  "set": 3,
  "type": "single",
  "question": "Which number identifies an extended numbered IPv4 ACL?",
  "options": [
   "150",
   "50",
   "99",
   "1350"
  ],
  "correct": [
   0
  ],
  "explanation": "Extended ACLs use the ranges 100 to 199 and 2000 to 2699. Standard ACLs use 1 to 99 and 1300 to 1999.",
  "image": null
 },
 {
  "id": "o94",
  "module": 14,
  "set": 4,
  "type": "single",
  "question": "Which command applies an IPv4 ACL to a router interface?",
  "options": [
   "ip access-group",
   "ip access-class",
   "ip access-list",
   "ipv6 traffic-filter"
  ],
  "correct": [
   0
  ],
  "explanation": "ip access-group applies the list to an interface in the in or out direction. ip access-class applies it to vty lines, and ip access-list creates a named list.",
  "image": null
 },
 {
  "id": "o95",
  "module": 14,
  "set": 5,
  "type": "single",
  "question": "What does the wildcard mask 0.0.0.0 mean in an ACE?",
  "options": [
   "All address bits must match",
   "All address bits are ignored",
   "Only the last octet must match",
   "Only the network part is ignored"
  ],
  "correct": [
   0
  ],
  "explanation": "A 0 bit means match, so 0.0.0.0 matches one exact address. The keyword host replaces it. The mask 255.255.255.255 ignores all bits.",
  "image": null
 },
 {
  "id": "o96",
  "module": 14,
  "set": 6,
  "type": "single",
  "question": "What does the established keyword permit in an extended ACL?",
  "options": [
   "Return TCP traffic with ACK or RST set",
   "All new TCP connections from the outside",
   "All UDP traffic to well-known ports",
   "Only encrypted TCP sessions"
  ],
  "correct": [
   0
  ],
  "explanation": "The established keyword allows only segments with the ACK or RST flag, so replies return but outside hosts cannot start new connections. It works only with TCP.",
  "image": null
 },
 {
  "id": "o97",
  "module": 14,
  "set": 1,
  "type": "single",
  "question": "What is true about IPv6 ACLs in Cisco IOS?",
  "options": [
   "They must be named",
   "They must be numbered 1 to 99",
   "They filter only by source address",
   "They use wildcard masks"
  ],
  "correct": [
   0
  ],
  "explanation": "IPv6 has only named ACLs, which are similar to extended IPv4 ACLs. They use prefix lengths instead of wildcard masks.",
  "image": null
 },
 {
  "id": "o98",
  "module": 14,
  "set": 2,
  "type": "single",
  "question": "Which packets should an edge router block when they arrive from the internet?",
  "options": [
   "Packets with a private source address",
   "Replies to DNS queries from inside",
   "Email sent to the public mail server",
   "ICMP echo replies to internal hosts"
  ],
  "correct": [
   0
  ],
  "explanation": "A packet from the internet with a private, loopback, or internal source address is spoofed and must be blocked. DNS and email are usually necessary traffic.",
  "image": null
 },
 {
  "id": "o99",
  "module": 15,
  "set": 3,
  "type": "single",
  "question": "Which firewall type makes a simple policy table look-up based on Layer 3 and Layer 4 information and keeps no connection state?",
  "options": [
   "Packet filtering firewall",
   "Stateful firewall",
   "Application gateway firewall",
   "Next-generation firewall"
  ],
  "correct": [
   0
  ],
  "explanation": "A packet filtering firewall is stateless and is usually part of a router. A stateful firewall records connections in a state table.",
  "image": null
 },
 {
  "id": "o100",
  "module": 15,
  "set": 4,
  "type": "single",
  "question": "Why is packet filtering vulnerable to IP spoofing?",
  "options": [
   "Arbitrary packets can be made to fit the ACL criteria",
   "It encrypts only the packet header",
   "It checks the contents of each web page",
   "It requires a password for every packet"
  ],
  "correct": [
   0
  ],
  "explanation": "A threat actor can send packets that match the ACL criteria and pass through the filter. A stateful firewall checks whether a packet belongs to an existing connection.",
  "image": null
 },
 {
  "id": "o101",
  "module": 15,
  "set": 5,
  "type": "single",
  "question": "A client connects to a website, but the web server sees only the address of an intermediate device. Which firewall type is in use?",
  "options": [
   "Application gateway (proxy)",
   "Packet filtering",
   "Transparent",
   "Host-based"
  ],
  "correct": [
   0
  ],
  "explanation": "A proxy firewall connects to the server on behalf of the client, so there is no direct connection between them. A transparent firewall filters traffic between bridged interfaces.",
  "image": null
 },
 {
  "id": "o102",
  "module": 15,
  "set": 6,
  "type": "single",
  "question": "In a design with inside, outside, and DMZ interfaces, how is traffic from the DMZ to the inside network usually treated?",
  "options": [
   "It is blocked",
   "It is permitted without inspection",
   "It is encrypted and forwarded",
   "It is copied to an IDS and permitted"
  ],
  "correct": [
   0
  ],
  "explanation": "Traffic from the DMZ to the private network is usually blocked, so a compromised public server cannot be used to reach internal hosts.",
  "image": null
 },
 {
  "id": "o103",
  "module": 15,
  "set": 1,
  "type": "single",
  "question": "Why do stateful firewalls have difficulty with UDP and ICMP?",
  "options": [
   "These protocols carry no connection information",
   "These protocols are always encrypted",
   "These protocols use only one port",
   "These protocols work only at Layer 2"
  ],
  "correct": [
   0
  ],
  "explanation": "UDP and ICMP do not carry connection information for a state table, unlike TCP with its handshake and flags. Filtering of these protocols is therefore less reliable.",
  "image": null
 },
 {
  "id": "o104",
  "module": 15,
  "set": 2,
  "type": "single",
  "question": "Which threat is a perimeter firewall unable to stop?",
  "options": [
   "An attack between hosts in the same zone",
   "A connection from outside to a blocked port",
   "A packet from a denied source network",
   "A Telnet session forbidden by policy"
  ],
  "correct": [
   0
  ],
  "explanation": "Firewalls do not stop intrusions that come from hosts within the same network or zone, because that traffic does not cross the firewall.",
  "image": null
 },
 {
  "id": "o105",
  "module": 15,
  "set": 3,
  "type": "single",
  "question": "Which best practice should be followed when writing a firewall policy?",
  "options": [
   "Deny all traffic by default and permit needed services",
   "Permit all traffic and block known threats later",
   "Allow every user to change the rules",
   "Disable logging to improve speed"
  ],
  "correct": [
   0
  ],
  "explanation": "The policy should deny all traffic by default and permit only the services that are needed. Logs should be monitored regularly, and changes should be controlled.",
  "image": null
 },
 {
  "id": "o106",
  "module": 15,
  "set": 4,
  "type": "single",
  "question": "What is one benefit of using a firewall?",
  "options": [
   "It hides sensitive hosts from untrusted users",
   "It replaces the need for backups",
   "It removes the need for user training",
   "It speeds up all network traffic"
  ],
  "correct": [
   0
  ],
  "explanation": "Firewalls prevent the exposure of sensitive hosts, resources, and applications to untrusted users. They do not replace backups, recovery planning, or informed staff.",
  "image": null
 },
 {
  "id": "o107",
  "module": 15,
  "set": 5,
  "type": "single",
  "question": "Which firewall filters IP traffic between a pair of bridged interfaces?",
  "options": [
   "Transparent firewall",
   "Personal firewall",
   "Application gateway",
   "Hybrid firewall"
  ],
  "correct": [
   0
  ],
  "explanation": "A transparent firewall works between bridged interfaces. A personal firewall runs on a single host, and a hybrid firewall combines several firewall types.",
  "image": null
 },
 {
  "id": "o108",
  "module": 16,
  "set": 6,
  "type": "single",
  "question": "What is the default behavior for traffic between two different zones in a ZPF?",
  "options": [
   "It is blocked until a policy permits it",
   "It is passed without inspection",
   "It is passed and logged",
   "It is inspected automatically"
  ],
  "correct": [
   0
  ],
  "explanation": "The default inter-zone policy is to drop all traffic unless a policy explicitly allows it. Traffic between interfaces in the same zone passes without a policy.",
  "image": null
 },
 {
  "id": "o109",
  "module": 16,
  "set": 1,
  "type": "single",
  "question": "In a class-map, which parameter requires a packet to meet every listed criterion?",
  "options": [
   "match-all",
   "match-any",
   "inspect",
   "service-policy"
  ],
  "correct": [
   0
  ],
  "explanation": "match-all requires all criteria to be met, and match-any requires only one of them. inspect is an action, and service-policy attaches a policy to a zone pair.",
  "image": null
 },
 {
  "id": "o110",
  "module": 16,
  "set": 2,
  "type": "single",
  "question": "Which component defines the action, such as inspect, drop, or pass, for each traffic class?",
  "options": [
   "policy-map",
   "class-map",
   "zone-pair",
   "zone-member"
  ],
  "correct": [
   0
  ],
  "explanation": "A policy-map assigns an action to each class. A class-map identifies the traffic, and a zone-pair defines the source and destination zones.",
  "image": null
 },
 {
  "id": "o111",
  "module": 16,
  "set": 3,
  "type": "single",
  "question": "What happens to traffic sent to the router's own interfaces if no zone pair with the self zone is configured?",
  "options": [
   "It is permitted",
   "It is dropped",
   "It is inspected",
   "It is redirected to the DMZ"
  ],
  "correct": [
   0
  ],
  "explanation": "The self zone is an exception to default deny: traffic to and from the router is permitted by default. A policy applies only when a zone pair with the self zone exists.",
  "image": null
 },
 {
  "id": "o112",
  "module": 16,
  "set": 4,
  "type": "single",
  "question": "To how many security zones can a single router interface belong?",
  "options": [
   "One",
   "Two",
   "Four",
   "Unlimited"
  ],
  "correct": [
   0
  ],
  "explanation": "An interface can be a member of only one zone. A zone itself can contain several interfaces with similar security requirements.",
  "image": null
 },
 {
  "id": "o113",
  "module": 16,
  "set": 5,
  "type": "single",
  "question": "Which step comes first when configuring a zone-based policy firewall?",
  "options": [
   "Create the zones",
   "Assign zones to interfaces",
   "Define an action with a policy-map",
   "Match a zone pair to a policy"
  ],
  "correct": [
   0
  ],
  "explanation": "The order is: create zones, identify traffic with a class-map, define an action with a policy-map, create a zone pair and attach the policy, and then assign interfaces.",
  "image": null
 },
 {
  "id": "o114",
  "module": 17,
  "set": 6,
  "type": "single",
  "question": "A startup rents virtual servers and storage and installs its own operating systems and applications. Which cloud model is this?",
  "options": [
   "IaaS",
   "SaaS",
   "PaaS",
   "VDI"
  ],
  "correct": [
   0
  ],
  "explanation": "In IaaS, the provider supplies virtualized infrastructure, and the client manages the OS and applications. In PaaS and SaaS, the provider manages the OS.",
  "image": null
 },
 {
  "id": "o115",
  "module": 17,
  "set": 1,
  "type": "single",
  "question": "In the shared responsibility model, who is always responsible for the data stored in the cloud?",
  "options": [
   "The client",
   "The provider",
   "The internet service provider",
   "The Cloud Security Alliance"
  ],
  "correct": [
   0
  ],
  "explanation": "Data is always the responsibility of the client in every service model. Physical infrastructure is always the responsibility of the provider.",
  "image": null
 },
 {
  "id": "o116",
  "module": 17,
  "set": 2,
  "type": "single",
  "question": "Several banks that follow the same regulations share one cloud platform. Which deployment type is this?",
  "options": [
   "Community cloud",
   "Public cloud",
   "Private cloud",
   "Hybrid cloud"
  ],
  "correct": [
   0
  ],
  "explanation": "A community cloud is shared by several organizations from the same industry with common needs. A hybrid cloud combines two or more deployment types.",
  "image": null
 },
 {
  "id": "o117",
  "module": 17,
  "set": 3,
  "type": "single",
  "question": "Where is data processed in edge computing?",
  "options": [
   "On the device or sensor itself",
   "In a central public cloud",
   "On a backup tape library",
   "In the provider's support office"
  ],
  "correct": [
   0
  ],
  "explanation": "Edge computing processes data on the device or sensor. Fog computing processes it in an IoT gateway inside the local network.",
  "image": null
 },
 {
  "id": "o118",
  "module": 18,
  "set": 4,
  "type": "single",
  "question": "Alice wants to send Bob a message that only Bob can read. Which key should she use to encrypt it?",
  "options": [
   "Bob's public key",
   "Bob's private key",
   "Alice's public key",
   "Alice's private key"
  ],
  "correct": [
   0
  ],
  "explanation": "Data encrypted with Bob's public key can be decrypted only with his private key, which gives confidentiality. Encrypting with Alice's private key would give authentication.",
  "image": null
 },
 {
  "id": "o119",
  "module": 18,
  "set": 5,
  "type": "single",
  "question": "Two users have the same password, but their stored hashes are different. What was added before hashing?",
  "options": [
   "A salt",
   "A certificate",
   "A checksum",
   "A stego key"
  ],
  "correct": [
   0
  ],
  "explanation": "A salt is a unique random string that is added to the password before hashing. It makes lookup tables and rainbow tables ineffective.",
  "image": null
 },
 {
  "id": "o120",
  "module": 18,
  "set": 6,
  "type": "single",
  "question": "A browser wants to query a server for the immediate revocation status of a certificate instead of downloading a list. Which protocol does it use?",
  "options": [
   "OCSP",
   "CRL",
   "X.509",
   "HMAC"
  ],
  "correct": [
   0
  ],
  "explanation": "OCSP queries a server for the current status of one certificate. A CRL is a list of revoked serial numbers that must be downloaded and checked.",
  "image": null
 },
 {
  "id": "o121",
  "module": 18,
  "set": 1,
  "type": "single",
  "question": "Which hashing algorithm should be avoided because it produces only a 128-bit digest and is considered legacy?",
  "options": [
   "MD5",
   "SHA-256",
   "SHA-3",
   "SHA-512"
  ],
  "correct": [
   0
  ],
  "explanation": "MD5 produces a 128-bit digest and is legacy. SHA-2 algorithms, such as SHA-256, or SHA-3 should be used where possible.",
  "image": null
 },
 {
  "id": "o122",
  "module": 18,
  "set": 2,
  "type": "single",
  "question": "Secret text is hidden inside a picture so that nobody notices that a message exists. Which technique is this?",
  "options": [
   "Steganography",
   "Tokenization",
   "Key stretching",
   "Data masking"
  ],
  "correct": [
   0
  ],
  "explanation": "Steganography conceals the existence of a message inside another file. Data masking replaces sensitive data with a realistic but fictional version.",
  "image": null
 },
 {
  "id": "o123",
  "module": 18,
  "set": 3,
  "type": "single",
  "question": "Why are symmetric algorithms preferred for encrypting bulk VPN traffic?",
  "options": [
   "They are faster than asymmetric ones",
   "They do not require any key",
   "They use a different key on each side",
   "They produce a fixed-length digest"
  ],
  "correct": [
   0
  ],
  "explanation": "Symmetric algorithms are fast and use little CPU, so they suit large volumes of data. Asymmetric algorithms are slower and are used for signatures and key exchange.",
  "image": null
 },
 {
  "id": "o124",
  "module": 18,
  "set": 4,
  "type": "single",
  "question": "What does a digital signature on a downloaded program prove?",
  "options": [
   "The author and that the code is unchanged",
   "The program contains no software bugs",
   "The download was encrypted end to end",
   "The program runs without administrator rights"
  ],
  "correct": [
   0
  ],
  "explanation": "Code signing verifies the publisher and shows that the file was not modified after signing. It does not guarantee that the program has no bugs.",
  "image": null
 },
 {
  "id": "o125",
  "module": 18,
  "set": 5,
  "type": "single",
  "question": "Which PKI topology uses one root CA with subordinate CAs and scales well?",
  "options": [
   "Hierarchical",
   "Single-root",
   "Cross-certified",
   "Self-signed"
  ],
  "correct": [
   0
  ],
  "explanation": "In a hierarchical topology, the root CA issues certificates to subordinate CAs, which makes it scalable. A single-root topology is simple but has a single point of failure.",
  "image": null
 },
 {
  "id": "o126",
  "module": 19,
  "set": 6,
  "type": "single",
  "question": "On which port do syslog servers typically listen?",
  "options": [
   "UDP 514",
   "TCP 443",
   "UDP 123",
   "TCP 25"
  ],
  "correct": [
   0
  ],
  "explanation": "Syslog servers typically listen on UDP port 514. UDP 123 is used by NTP, TCP 443 by HTTPS, and TCP 25 by SMTP.",
  "image": null
 },
 {
  "id": "o127",
  "module": 19,
  "set": 1,
  "type": "single",
  "question": "An analyst sees DNS queries with extremely long, random-looking subdomains from one host. What should be suspected?",
  "options": [
   "Data exfiltration through DNS",
   "A normal DHCP renewal",
   "A failed NTP synchronization",
   "A full syslog server"
  ],
  "correct": [
   0
  ],
  "explanation": "Stolen data can be encoded, for example in Base64, and sent as the subdomain of DNS queries. A spike of long random names is therefore suspicious.",
  "image": null
 },
 {
  "id": "o128",
  "module": 19,
  "set": 2,
  "type": "single",
  "question": "How does Tor make it difficult to track users?",
  "options": [
   "Each relay knows only the previous and next hop",
   "All traffic goes through one trusted server",
   "It sends traffic only at night",
   "It blocks all incoming connections"
  ],
  "correct": [
   0
  ],
  "explanation": "In onion routing, each relay removes one layer of encryption and learns only the next hop. No single relay knows the entire path between the user and the destination.",
  "image": null
 },
 {
  "id": "o129",
  "module": 19,
  "set": 3,
  "type": "single",
  "question": "Which protocols are responsible for downloading email, and possibly malware, to a host?",
  "options": [
   "IMAP and POP3",
   "SMTP and SNMP",
   "NTP and DNS",
   "FTP and TFTP"
  ],
  "correct": [
   0
  ],
  "explanation": "IMAP and POP3 download messages from the mail server to the host. SMTP sends mail from the host and between mail servers.",
  "image": null
 },
 {
  "id": "o130",
  "module": 19,
  "set": 4,
  "type": "single",
  "question": "A packet capture shows one domain name resolving to several IP addresses during a single transaction. What is a harmless explanation?",
  "options": [
   "Load balancing",
   "ARP poisoning",
   "DHCP starvation",
   "ICMP tunneling"
  ],
  "correct": [
   0
  ],
  "explanation": "Load balancing distributes traffic among devices or paths, and DNS can return several IP addresses for one domain. This may look suspicious even though it is normal.",
  "image": null
 },
 {
  "id": "o131",
  "module": 19,
  "set": 5,
  "type": "single",
  "question": "How can ICMP be misused after a host has been infected?",
  "options": [
   "To tunnel data out of the network",
   "To assign rogue IP addresses",
   "To encrypt files on a disk",
   "To change the SSID of an AP"
  ],
  "correct": [
   0
  ],
  "explanation": "ICMP tunneling uses crafted packets to transfer files from an infected host to the threat actor. ICMP is also used for reconnaissance of the network.",
  "image": null
 },
 {
  "id": "o132",
  "module": 19,
  "set": 6,
  "type": "single",
  "question": "Why should peer-to-peer file sharing not be allowed on a corporate network?",
  "options": [
   "It can bypass protections and spread malware",
   "It works only with IPv6 addresses",
   "It requires a public web server",
   "It stops the DHCP service"
  ],
  "correct": [
   0
  ],
  "explanation": "P2P activity can circumvent firewall protections and is a common way to spread malware. Hosts act as both clients and servers, which makes it hard to monitor.",
  "image": null
 },
 {
  "id": "o133",
  "module": 20,
  "set": 1,
  "type": "single",
  "question": "A syslog message has severity level 0. What does this mean?",
  "options": [
   "The system is unusable",
   "The message is for debugging",
   "Operation is normal",
   "A warning condition exists"
  ],
  "correct": [
   0
  ],
  "explanation": "Level 0 is Emergency, and lower numbers mean higher severity. Level 7 is Debug, level 6 is Informational, and level 4 is Warning.",
  "image": null
 },
 {
  "id": "o134",
  "module": 20,
  "set": 2,
  "type": "single",
  "question": "Which Windows log records logon attempts and access to files and other objects?",
  "options": [
   "Security log",
   "Application log",
   "System log",
   "Setup log"
  ],
  "correct": [
   0
  ],
  "explanation": "The Security log contains audited events, such as logon attempts and object access. The System log covers drivers, processes, and hardware.",
  "image": null
 },
 {
  "id": "o135",
  "module": 20,
  "set": 3,
  "type": "single",
  "question": "A SIEM combines duplicate event records to reduce the volume of data. Which function is this?",
  "options": [
   "Aggregation",
   "Correlation",
   "Normalization",
   "Reporting"
  ],
  "correct": [
   0
  ],
  "explanation": "Aggregation consolidates duplicate records. Correlation links related events from different systems, and normalization maps them into a common data model.",
  "image": null
 },
 {
  "id": "o136",
  "module": 20,
  "set": 4,
  "type": "single",
  "question": "A syslog message has Facility 4 and Severity 2. What is its PRI value?",
  "options": [
   "34",
   "6",
   "42",
   "18"
  ],
  "correct": [
   0
  ],
  "explanation": "PRI is Facility multiplied by 8 plus Severity: 4 x 8 + 2 = 34.",
  "image": null
 },
 {
  "id": "o137",
  "module": 20,
  "set": 5,
  "type": "single",
  "question": "Which data type consists of the requests and replies that were exchanged, such as an HTTP GET and its response?",
  "options": [
   "Transaction data",
   "Session data",
   "Statistical data",
   "Alert data"
  ],
  "correct": [
   0
  ],
  "explanation": "Transaction data consists of the messages exchanged during a network session. Session data only describes the conversation, for example its 5-tuple and duration.",
  "image": null
 },
 {
  "id": "o138",
  "module": 21,
  "set": 6,
  "type": "single",
  "question": "An attacker steals data, but none of the security tools raises an alert. How is this situation classified?",
  "options": [
   "False negative",
   "False positive",
   "True negative",
   "True positive"
  ],
  "correct": [
   0
  ],
  "explanation": "A false negative means that an incident occurred without an alert, which is the most dangerous case. A true negative means that there was no alert and no incident.",
  "image": null
 },
 {
  "id": "o139",
  "module": 21,
  "set": 1,
  "type": "single",
  "question": "In Security Onion, which tool is the high-level console where an analyst usually starts investigating alerts?",
  "options": [
   "Sguil",
   "Snort",
   "Wireshark",
   "PulledPork"
  ],
  "correct": [
   0
  ],
  "explanation": "Sguil provides a console for investigating alerts from many sources and lets the analyst pivot to other tools. Snort generates alerts, and Wireshark displays packet captures.",
  "image": null
 },
 {
  "id": "o140",
  "module": 21,
  "set": 2,
  "type": "single",
  "question": "Which part of a Snort rule is the unique number that identifies the rule?",
  "options": [
   "sid",
   "msg",
   "content",
   "rev"
  ],
  "correct": [
   0
  ],
  "explanation": "The sid is the unique identifier of the rule. msg is the text of the alert, content is the data to match, and rev is the revision number.",
  "image": null
 },
 {
  "id": "o141",
  "module": 21,
  "set": 3,
  "type": "single",
  "question": "An analysis assumes that for an exploit to succeed, every known prior step must also succeed. Which approach is this?",
  "options": [
   "Deterministic analysis",
   "Probabilistic analysis",
   "Retrospective analysis",
   "Statistical sampling"
  ],
  "correct": [
   0
  ],
  "explanation": "Deterministic analysis relies on known steps and describes only the worst case. Probabilistic analysis estimates the likelihood that an exploit will succeed.",
  "image": null
 },
 {
  "id": "o142",
  "module": 22,
  "set": 4,
  "type": "single",
  "question": "Who determines the purposes for which personal data is processed and the way it is processed?",
  "options": [
   "Data controller",
   "Data processor",
   "Data custodian",
   "Data steward"
  ],
  "correct": [
   0
  ],
  "explanation": "The data controller determines the purposes and the way of processing. The data processor handles the data on behalf of the controller.",
  "image": null
 },
 {
  "id": "o143",
  "module": 22,
  "set": 5,
  "type": "single",
  "question": "A US hospital handles electronic patient health records. Which regulation mainly applies?",
  "options": [
   "HIPAA",
   "SOX",
   "FERPA",
   "GLBA"
  ],
  "correct": [
   0
  ],
  "explanation": "HIPAA sets standards for the protection of health information. FERPA covers education records, SOX covers corporate accounting, and GLBA covers financial institutions.",
  "image": null
 },
 {
  "id": "o144",
  "module": 22,
  "set": 6,
  "type": "single",
  "question": "A shop accepts credit card payments and must follow a contractual set of security rules. Which one is it?",
  "options": [
   "PCI DSS",
   "FISMA",
   "COPPA",
   "CIPA"
  ],
  "correct": [
   0
  ],
  "explanation": "PCI DSS is a contractual standard that governs how credit card data is protected. FISMA applies to federal agencies, and COPPA protects children under 13 online.",
  "image": null
 },
 {
  "id": "o145",
  "module": 22,
  "set": 1,
  "type": "single",
  "question": "A manager chooses the action that brings the greatest good to the greatest number of people. Which ethical perspective is this?",
  "options": [
   "Utilitarian ethics",
   "The rights approach",
   "The common good approach",
   "Administrative ethics"
  ],
  "correct": [
   0
  ],
  "explanation": "Utilitarian ethics judges actions by their consequences and seeks the greatest good for the most people. The rights approach protects each individual's right to choose.",
  "image": null
 },
 {
  "id": "o146",
  "module": 22,
  "set": 2,
  "type": "single",
  "question": "Which category of cybercrime includes malware attacks and denial-of-service attacks on a computer?",
  "options": [
   "Computer-targeted crime",
   "Computer-assisted crime",
   "Computer-incidental crime",
   "Computer-supported fraud"
  ],
  "correct": [
   0
  ],
  "explanation": "In a computer-targeted crime, the computer itself is the target. In a computer-assisted crime, the computer is a tool used to commit theft or fraud.",
  "image": null
 },
 {
  "id": "o147",
  "module": 22,
  "set": 3,
  "type": "single",
  "question": "How does ISO 27002 differ from ISO 27001?",
  "options": [
   "It gives controls, or how to reach the objectives",
   "It lists only laws of the United States",
   "It scores the severity of vulnerabilities",
   "It defines the format of certificates"
  ],
  "correct": [
   0
  ],
  "explanation": "ISO 27001 contains control objectives, which are high-level requirements. ISO 27002 contains controls that describe how to accomplish the objectives.",
  "image": null
 },
 {
  "id": "o148",
  "module": 22,
  "set": 4,
  "type": "single",
  "question": "An auditor evaluates a cloud provider's controls over a period of at least six months. Which SOC 2 report is this?",
  "options": [
   "Type II",
   "Type I",
   "SOC 0",
   "CMMC level 1"
  ],
  "correct": [
   0
  ],
  "explanation": "A Type II audit covers a period of at least six months. A Type I audit examines the controls at a single point in time.",
  "image": null
 },
 {
  "id": "o149",
  "module": 22,
  "set": 5,
  "type": "single",
  "question": "Which type of policy gives detailed direction for one particular operational problem?",
  "options": [
   "Issue-specific policy",
   "Master cybersecurity policy",
   "System-specific policy",
   "Organizational vision statement"
  ],
  "correct": [
   0
  ],
  "explanation": "An issue-specific policy addresses a particular topic or problem in detail. A system-specific policy applies to given devices, and a master policy is the blueprint for the whole program.",
  "image": null
 },
 {
  "id": "o150",
  "module": 22,
  "set": 6,
  "type": "single",
  "question": "Which role implements the classification and security controls for data according to the owner's rules?",
  "options": [
   "Data custodian",
   "Data owner",
   "Data protection officer",
   "Data processor"
  ],
  "correct": [
   0
  ],
  "explanation": "The data custodian implements the classification and controls. The data owner assigns the classification and decides the access criteria.",
  "image": null
 },
 {
  "id": "o151",
  "module": 23,
  "set": 1,
  "type": "single",
  "question": "A scan logs in to the target with a username and password and produces fewer false positives. Which type of scan is this?",
  "options": [
   "Credentialed scan",
   "Non-credentialed scan",
   "Intrusive scan",
   "Port sweep"
  ],
  "correct": [
   0
  ],
  "explanation": "A credentialed scan uses valid accounts to examine the system in detail. A non-credentialed scan is less invasive and gives an outsider's view.",
  "image": null
 },
 {
  "id": "o152",
  "module": 23,
  "set": 2,
  "type": "single",
  "question": "A user can reach a website by IP address but not by name. Which command should be used to query the DNS server?",
  "options": [
   "nslookup",
   "tracert",
   "arp",
   "netstat"
  ],
  "correct": [
   0
  ],
  "explanation": "nslookup queries a DNS server to troubleshoot name resolution. tracert shows the path to a destination, and netstat shows connections and listening ports.",
  "image": null
 },
 {
  "id": "o153",
  "module": 23,
  "set": 3,
  "type": "single",
  "question": "Which tool detects and reports changes made to files in a file system?",
  "options": [
   "Integrity checker",
   "Password cracker",
   "Port scanner",
   "War-driving kit"
  ],
  "correct": [
   0
  ],
  "explanation": "Integrity checkers, such as Tripwire, detect and report changes in systems. Password crackers detect weak passwords that users have chosen.",
  "image": null
 },
 {
  "id": "o154",
  "module": 23,
  "set": 4,
  "type": "single",
  "question": "What makes a penetration test legal and ethical?",
  "options": [
   "Permission from the owner",
   "The use of free tools only",
   "The absence of a written report",
   "Testing only at night"
  ],
  "correct": [
   0
  ],
  "explanation": "Ethical hacking is done with permission, and the rules of engagement are agreed on during the planning phase. Without permission, the same actions are a crime.",
  "image": null
 },
 {
  "id": "o155",
  "module": 23,
  "set": 5,
  "type": "single",
  "question": "In which phase of a penetration test does the tester escalate privileges and pivot to other systems?",
  "options": [
   "Attack",
   "Planning",
   "Discovery",
   "Reporting"
  ],
  "correct": [
   0
  ],
  "explanation": "In the attack phase, the tester gains access, escalates privileges, and pivots. Discovery gathers information, and planning sets the rules of engagement.",
  "image": null
 },
 {
  "id": "o156",
  "module": 23,
  "set": 6,
  "type": "single",
  "question": "A vulnerability scanner reports a weakness that does not actually exist. What is this result called?",
  "options": [
   "False positive",
   "False negative",
   "True negative",
   "Zero-day"
  ],
  "correct": [
   0
  ],
  "explanation": "A false positive reports a weakness that is not there. A false negative is more dangerous, because the scanner misses a weakness that exists.",
  "image": null
 },
 {
  "id": "o157",
  "module": 23,
  "set": 1,
  "type": "single",
  "question": "What is the main benefit of SOAR compared with a traditional SIEM?",
  "options": [
   "It responds to low-level events automatically",
   "It captures packets at the NIC",
   "It replaces every security policy",
   "It works without any log data"
  ],
  "correct": [
   0
  ],
  "explanation": "SOAR automates vulnerability management, incident response, and security operations without human intervention. A SIEM mainly collects, correlates, and reports events.",
  "image": null
 },
 {
  "id": "o158",
  "module": 24,
  "set": 2,
  "type": "single",
  "question": "Which free service of the US Department of Homeland Security shares cyber threat indicators in real time?",
  "options": [
   "AIS",
   "CVE",
   "Nessus",
   "(ISC)2"
  ],
  "correct": [
   0
  ],
  "explanation": "Automated Indicator Sharing (AIS) exchanges threat indicators in real time between the government and the private sector. CVE is a dictionary of known vulnerabilities.",
  "image": null
 },
 {
  "id": "o159",
  "module": 24,
  "set": 3,
  "type": "single",
  "question": "Which type of threat intelligence data describes how attackers operate?",
  "options": [
   "TTP",
   "IOC",
   "Reputation data",
   "CVE identifier"
  ],
  "correct": [
   0
  ],
  "explanation": "Tactics, techniques, and procedures (TTP) describe the behavior of attackers. IOCs are evidence that a compromise has occurred, and reputation data rates destinations.",
  "image": null
 },
 {
  "id": "o160",
  "module": 24,
  "set": 4,
  "type": "single",
  "question": "Which resource is a knowledge base used to research adversary behavior by tactics and techniques?",
  "options": [
   "MITRE ATT&CK",
   "SecurityNewsWire",
   "SpamCop",
   "NewsBites"
  ],
  "correct": [
   0
  ],
  "explanation": "MITRE ATT&CK documents the real-world tactics, techniques, and procedures of threat actors. NewsBites is a weekly digest of security news from SANS.",
  "image": null
 },
 {
  "id": "o161",
  "module": 24,
  "set": 5,
  "type": "single",
  "question": "Which organization brings together incident response teams from government, commercial, and educational organizations?",
  "options": [
   "FIRST",
   "MITRE",
   "SANS",
   "Mandiant"
  ],
  "correct": [
   0
  ],
  "explanation": "FIRST is the Forum of Incident Response and Security Teams. MITRE maintains the CVE list, and SANS offers security training and research.",
  "image": null
 },
 {
  "id": "o162",
  "module": 24,
  "set": 6,
  "type": "single",
  "question": "Which rule sets and tools are maintained by Cisco Talos?",
  "options": [
   "Snort.org, ClamAV, and SpamCop",
   "Nessus, Nmap, and Metasploit",
   "STIX, TAXII, and CybOX",
   "Puppet, Chef, and Ansible"
  ],
  "correct": [
   0
  ],
  "explanation": "Talos maintains the rule sets of Snort.org, ClamAV, and SpamCop. STIX, TAXII, and CybOX are standards for sharing threat intelligence.",
  "image": null
 },
 {
  "id": "o163",
  "module": 24,
  "set": 1,
  "type": "single",
  "question": "Why are standards such as STIX and TAXII used to share threat intelligence?",
  "options": [
   "They allow automated, machine-readable exchange",
   "They encrypt files on the user's laptop",
   "They replace antivirus software",
   "They assign risk owners in a company"
  ],
  "correct": [
   0
  ],
  "explanation": "Open standards make it possible to exchange threat intelligence automatically in a consistent, machine-readable format. They do not protect a host by themselves.",
  "image": null
 },
 {
  "id": "o164",
  "module": 25,
  "set": 2,
  "type": "single",
  "question": "In which order are the steps of the vulnerability management life cycle performed after assets have been discovered?",
  "options": [
   "Prioritize, assess, report, remediate, verify",
   "Assess, verify, remediate, report, prioritize",
   "Remediate, report, assess, verify, prioritize",
   "Report, prioritize, verify, assess, remediate"
  ],
  "correct": [
   0
  ],
  "explanation": "The cycle is: discover, prioritize assets, assess, report, remediate, and verify. Verification confirms through audits that the threats have been eliminated.",
  "image": null
 },
 {
  "id": "o165",
  "module": 25,
  "set": 3,
  "type": "single",
  "question": "A vulnerability has a CVSS score of 9.8. Which severity rating does it have?",
  "options": [
   "Critical",
   "High",
   "Medium",
   "Low"
  ],
  "correct": [
   0
  ],
  "explanation": "Scores from 9.0 to 10.0 are Critical. High is 7.0 to 8.9, Medium is 4.0 to 6.9, and Low is 0.1 to 3.9.",
  "image": null
 },
 {
  "id": "o166",
  "module": 25,
  "set": 4,
  "type": "single",
  "question": "A company outsources part of its security operations and shifts some of the risk to another party. Which risk response is this?",
  "options": [
   "Risk sharing",
   "Risk avoidance",
   "Risk retention",
   "Risk reduction"
  ],
  "correct": [
   0
  ],
  "explanation": "Risk sharing shifts part of the risk to other parties, for example by outsourcing. Risk retention accepts the risk and its consequences.",
  "image": null
 },
 {
  "id": "o167",
  "module": 26,
  "set": 5,
  "type": "single",
  "question": "An asset is worth $80,000, and one incident would destroy 25% of it. What is the single loss expectancy (SLE)?",
  "options": [
   "$20,000",
   "$25,000",
   "$60,000",
   "$3,200"
  ],
  "correct": [
   0
  ],
  "explanation": "SLE = asset value x exposure factor = 80,000 x 0.25 = $20,000. Multiplying the SLE by the ARO would give the annualized loss expectancy.",
  "image": null
 },
 {
  "id": "o168",
  "module": 26,
  "set": 6,
  "type": "single",
  "question": "Which type of risk analysis relies on opinions and scenarios instead of exact numbers?",
  "options": [
   "Qualitative analysis",
   "Quantitative analysis",
   "Statistical analysis",
   "Deterministic analysis"
  ],
  "correct": [
   0
  ],
  "explanation": "Qualitative analysis plots likelihood against impact, often in a risk matrix. Quantitative analysis assigns numerical values, such as SLE and ALE.",
  "image": null
 },
 {
  "id": "o169",
  "module": 26,
  "set": 1,
  "type": "single",
  "question": "A legacy server cannot be patched, so the company isolates it and monitors it closely instead. Which functional control is this?",
  "options": [
   "Compensative control",
   "Deterrent control",
   "Detective control",
   "Recovery control"
  ],
  "correct": [
   0
  ],
  "explanation": "A compensative control substitutes for or strengthens another control that cannot be used. A recovery control brings resources back to normal after a violation.",
  "image": null
 },
 {
  "id": "o170",
  "module": 26,
  "set": 2,
  "type": "single",
  "question": "What is true about the cost of a countermeasure?",
  "options": [
   "It should not exceed the value of the asset",
   "It must always equal the asset value",
   "It should be higher than the possible loss",
   "It is not relevant to risk management"
  ],
  "correct": [
   0
  ],
  "explanation": "It makes no sense to spend more on protection than the asset is worth. The ALE helps an organization decide how much to spend.",
  "image": null
 },
 {
  "id": "o171",
  "module": 26,
  "set": 3,
  "type": "single",
  "question": "Which source of threat includes equipment and software failures?",
  "options": [
   "Structural",
   "Adversarial",
   "Accidental",
   "Environmental"
  ],
  "correct": [
   0
  ],
  "explanation": "Structural threats are failures of equipment and software. Accidental threats are actions without malicious intent, and environmental threats include fires and floods.",
  "image": null
 },
 {
  "id": "o172",
  "module": 27,
  "set": 4,
  "type": "single",
  "question": "In which step of the Cyber Kill Chain is the malicious payload transmitted to the target by email, website, or USB?",
  "options": [
   "Delivery",
   "Weaponization",
   "Exploitation",
   "Installation"
  ],
  "correct": [
   0
  ],
  "explanation": "Delivery transmits the weapon to the target. Weaponization creates it, and exploitation triggers the vulnerability after delivery.",
  "image": null
 },
 {
  "id": "o173",
  "module": 27,
  "set": 5,
  "type": "single",
  "question": "Which four core features make up an event in the Diamond Model?",
  "options": [
   "Adversary, capability, infrastructure, victim",
   "Tactic, technique, procedure, result",
   "Source, destination, port, protocol",
   "Plan, policy, procedure, tool"
  ],
  "correct": [
   0
  ],
  "explanation": "The core features are the adversary, capability, infrastructure, and victim. Timestamp, phase, and result are examples of meta-features.",
  "image": null
 },
 {
  "id": "o174",
  "module": 27,
  "set": 6,
  "type": "single",
  "question": "What does the chain of custody document?",
  "options": [
   "Who collected, handled, and had access to the evidence",
   "Which users are allowed to install software",
   "How the malware was written by the attacker",
   "When the next backup should be tested"
  ],
  "correct": [
   0
  ],
  "explanation": "The chain of custody shows who found the evidence and who handled, stored, and accessed it. Without it, evidence may not be accepted in court.",
  "image": null
 },
 {
  "id": "o175",
  "module": 27,
  "set": 1,
  "type": "single",
  "question": "Which phase of the NIST incident response life cycle includes a lessons learned meeting?",
  "options": [
   "Post-incident activities",
   "Preparation",
   "Detection and analysis",
   "Containment, eradication, and recovery"
  ],
  "correct": [
   0
  ],
  "explanation": "Lessons learned are discussed in the final phase, so that the organization can harden its defenses. Preparation creates and trains the CSIRT before incidents occur.",
  "image": null
 },
 {
  "id": "o176",
  "module": 27,
  "set": 2,
  "type": "single",
  "question": "A server room cannot operate for more than four hours without serious damage to the business. Which metric describes this maximum time?",
  "options": [
   "RTO",
   "MTTR",
   "MTBF",
   "ARO"
  ],
  "correct": [
   0
  ],
  "explanation": "The recovery time objective (RTO) is the maximum tolerable time a system can be unavailable. MTTR is the average time needed to repair a failed component.",
  "image": null
 },
 {
  "id": "o177",
  "module": 27,
  "set": 3,
  "type": "single",
  "question": "Why should an analyst work on a copy of the evidence and not on the original?",
  "options": [
   "To keep the original unchanged",
   "To make the analysis faster",
   "To reduce the size of the files",
   "To hide the case from management"
  ],
  "correct": [
   0
  ],
  "explanation": "The original must be preserved in its initial state. A bit-level copy can be compared with the archived original to show that nothing was altered.",
  "image": null
 },
 {
  "id": "o178",
  "module": 27,
  "set": 4,
  "type": "single",
  "question": "What is the first step in business continuity planning recommended by NIST after the policy statement is written?",
  "options": [
   "Conduct a business impact analysis",
   "Test the contingency plan",
   "Buy a second data center",
   "Maintain the plan"
  ],
  "correct": [
   0
  ],
  "explanation": "After the policy statement, the BIA identifies critical processes, systems, and their dependencies. Testing and maintaining the plan are the final steps.",
  "image": null
 },
 {
  "id": "o179",
  "module": 27,
  "set": 5,
  "type": "single",
  "question": "An infected host regularly sends beacons to a server on the internet. Which step of the Cyber Kill Chain is this?",
  "options": [
   "Command and control",
   "Reconnaissance",
   "Weaponization",
   "Delivery"
  ],
  "correct": [
   0
  ],
  "explanation": "In command and control, compromised hosts beacon out to the threat actor's server. It is the last good opportunity to detect and block the attack.",
  "image": null
 },
 {
  "id": "o180",
  "module": 27,
  "set": 6,
  "type": "single",
  "question": "A witness directly saw an employee break into the server room. Which type of evidence is this testimony?",
  "options": [
   "Direct evidence",
   "Corroborating evidence",
   "Indirect evidence",
   "Volatile evidence"
  ],
  "correct": [
   0
  ],
  "explanation": "Direct evidence includes eyewitness testimony and evidence that was indisputably in the possession of the accused. Indirect evidence, with other facts, only establishes a hypothesis.",
  "image": null
 }
];
