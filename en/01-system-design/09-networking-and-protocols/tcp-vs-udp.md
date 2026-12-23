[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/tcp-vs-udp.md)

# TCP vs UDP

> Two ways to send data: one complete and in order, the other fast with no guarantee.

## In plain words

TCP is registered mail: each envelope is confirmed and lost ones are sent again. UDP is a live broadcast: if you miss a word, the host does not go back.

## How it works

1. TCP first opens a connection, numbers the packets and resends lost ones.
2. UDP just sends and does not know what arrived.
3. Waiting for an old frame freezes a call, so video calls use UDP.
4. HTTP/3 runs over UDP (QUIC) but guarantees delivery itself.

```mermaid
flowchart LR
T[TCP] --> T1[every packet confirmed] --> T2[web, payment, files]
U[UDP] --> U1[send and go on] --> U2[calls, games, DNS]
```

## Real scenario

Audio for a video lesson goes over WebSocket (TCP). On a weak mobile network one packet is lost and all the sound behind it waits 2 seconds. With WebRTC (UDP) those 20 milliseconds are lost and the talk goes on.

## When you need it

- **You need it:** you build live audio, video or games
- **Not yet:** an ordinary web app: the browser chooses.

## What AI gets wrong here

- It suggests sending video frames over WebSocket.
- It forgets that some office networks block UDP and a TURN server is needed.
- It writes its own confirmation system on top of UDP.

## Checklist

- [ ] Live media uses WebRTC or a ready service
- [ ] There is a fallback where UDP is blocked
- [ ] It was tested on a weak network

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "TCP vs UDP" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the real-time and file features, the protocol each uses and problems on weak networks
2. PLAN (wait for my approval): propose the right protocol or a managed service and a fallback for networks that block UDP
3. TEST: test on a connection with 5% packet loss and 200 ms delay and compare quality before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [TCP vs UDP Comparison](https://www.youtube.com/watch?v=uwoD5YsGACg) — PowerCert Animated Videos, 4:37 (EN)

**Related topics:** [HTTP/2 and HTTP/3](http2-and-http3.md) · [Latency](latency.md) · [WebSockets](../03-messaging-and-async/websockets.md)

---

← [DNS](dns.md) · [Networking and protocols](README.md) · [HTTP/2 and HTTP/3](http2-and-http3.md) →
