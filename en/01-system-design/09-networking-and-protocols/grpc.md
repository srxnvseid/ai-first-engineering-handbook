[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/grpc.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/grpc.md)

# gRPC

> A fast protocol with a strict contract for services that call each other's functions.

## In plain words

JSON is a free-form letter that everyone writes as they like. gRPC is a printed form: every box has a place and type, so a machine reads it very fast.

## How it works

1. Functions and fields are written in a `.proto` file.
2. Code for any language is generated from it.
3. Data travels in binary form over HTTP/2.
4. Every call gets a deadline.

### Code example

```protobuf
syntax = "proto3";
service Orders {
  rpc Get (GetOrder) returns (Order);
  rpc Watch (GetOrder) returns (stream Order);  // live updates
}
message GetOrder { string id = 1; }
message Order { string id = 1; int64 total_minor = 2; string currency = 3; }  // never reuse a number
```

## Real scenario

A search service in Go calls an AI service in Python 4,000 times a second. Reading JSON eats 30% of the CPU, and a renamed field fails only in production. With gRPC the load falls and a mismatch shows up at build time.

## When you need it

- **You need it:** internal services talk a lot and use different languages
- **Not yet:** a public API for browsers: REST/JSON is easier.

## What AI gets wrong here

- It suggests gRPC for a small Next.js project.
- It reuses a field number, and old clients read wrong data.
- It sets no deadline.

## Checklist

- [ ] `.proto` files live in one place and are checked
- [ ] Every call has a deadline
- [ ] Removed numbers are marked `reserved`

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "gRPC" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list internal calls by volume, size and language, and check whether gRPC solves a real problem compared with JSON over HTTP
2. PLAN (wait for my approval): if yes, choose the contract location, deadlines, error codes and compatibility checks in CI
3. TEST: run old client with new server and new client with old server, and compare speed with the JSON version

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is RPC? gRPC Introduction.](https://www.youtube.com/watch?v=gnchfOojMk4) — ByteByteGo, 6:09 (EN)

**Related topics:** [HTTP/2 and HTTP/3](http2-and-http3.md) · [API versioning](api-versioning.md) · [Schema versioning](../05-databases-and-data/schema-versioning.md)

---

← [HTTP/2 and HTTP/3](http2-and-http3.md) · [Networking and protocols](README.md) · [Network partitions](network-partitions.md) →
