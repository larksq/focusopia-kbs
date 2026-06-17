---
doc_type: source
venue: IROS 2026
paper_index: 21
---

# 0021. Real-Time Optical Communication Using Event-Based Vision with Moving Transmitters

## Provenance

- arXiv: http://arxiv.org/abs/2603.19477v1
- PDF: https://arxiv.org/pdf/2603.19477v1
- Authors: Harmeet Dhillon, Pranay Katyal, Brendan Long, Rohan Walia, Matthew Cleaveland, Kevin Leahy
- Local PDF: not downloaded

## Linked summary

- [[summaries/0021 - Real-Time Optical Communication Using Event-Based Vision with Moving Transmitters]]

## Concepts

- [[concepts/accurate-time-control-while|Accurate Time Control While]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]

## Abstract

In multi-robot systems, traditional radio frequency (RF) communication struggles with contention and
jamming. Optical communication offers a strong alternative. However, conventional frame-based
cameras suffer from limited frame rates, motion blur, and reduced robustness under high dynamic
range lighting. Event cameras support microsecond temporal resolution and high dynamic range, making
them extremely sensitive to scene changes under fast relative motion with an optical transmitter.
Leveraging these strengths, we develop a complete optical communication system capable of tracking
moving transmitters and decoding messages in real time. Our system achieves over $95\%$ decoding
accuracy for text transmission during motion by implementing a Geometry-Aware Unscented Kalman
Filter (GA-UKF), achieving 7x faster processing speed compared to the previous state-of-the-art
method, while maintaining equivalent tracking accuracy at transmitting frequencies $\geq$ 1 kHz.

