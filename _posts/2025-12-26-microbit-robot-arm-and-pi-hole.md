---
layout: post
title: "Small Boards, Real Builds: A micro:bit Robot Arm and a Raspberry Pi Zero Ad Blocker"
date: 2025-12-26
thumbnail: assets/img/project_headers/chipset.jpg
description: Two small embedded projects, a micro:bit-controlled robot arm and a network-wide ad blocker with Pi-hole on a Raspberry Pi Zero
tags: microbit raspberry-pi pi-hole python robotics
categories: engineering
---

Small, inexpensive boards are a great way to learn embedded programming and networking. In this post I share two of my own builds: a robot arm controlled by a BBC micro:bit, and a Raspberry Pi Zero that blocks ads for every device on my home network.

## A Robot Arm Controlled by a micro:bit

The [micro:bit](https://microbit.org/) is a compact, versatile microcontroller designed to simplify programming and digital creation. Widely used in education and rapid prototyping, it features an LED matrix, built-in sensors, and connectivity options that empower users to explore interactive projects and learn coding.

I utilized the Micro:bit to develop a moving robot arm, which is controlled via a dedicated remote and mobile app. Programmed in Python, this project demonstrated the device's capacity for real-time control and automation, merging robotics with intuitive user interaction.

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/project_chipset/ubit.jpg" title="ubit" alt="Micro:bit microcontroller board with LED matrix and sensors powering a robot arm" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/project_chipset/robot_arm.jpg" title="robo-arm" alt="Python-programmed robot arm controlled by Micro:bit with remote control and mobile app integration" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Picture 1: A Micro:bit board powering a robot arm.
    Picture 2: A Python-programmed Micro:bit in action, controlling a robot arm through an attached remote and mobile app.
</div>

The arm is a 4-DOF (four degrees of freedom) Keyestudio kit that I assembled and programmed. Highlights of the build:

- **Dual joystick control** with analog input processing
- **Bluetooth remote control** from a mobile device
- **PCA9685 PWM driver** controlling the servos over I2C
- **Calibration scripts** for precise servo positions (0°, 90°, 180°)
- **MicroPython and MakeCode** versions of the control code

The code, wiring notes and calibration scripts are in the [micro:bit robot arm repository on GitHub](https://github.com/shameekvats/microbit-robot-arm).

Currently, I am expanding my exploration of the micro:bit's capabilities by developing methods to collect real time data using its sensors. This initiative is aimed at gathering rich datasets to train advanced AI models.

---

## A Network-Wide Ad Blocker on a Raspberry Pi Zero

The [Raspberry Pi](https://en.wikipedia.org/wiki/Raspberry_Pi) is a compact, low-power single-board computer. Its affordability, versatility, and strong community support have made it a popular among hobbyists and learners for a multitude of DIY, educational, and IoT projects.

I utilized the [Raspberry Pi zero](https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/) capabilities to transform it into a network-wide ad blocker through the [Pi-hole](https://pi-hole.net/) project. By configuring it as a DNS sinkhole, I intercepted and filtered out unwanted advertisements and tracking domains before they reached my devices. This approach resulted in a cleaner, faster, and more secure browsing experience, while also reducing overall bandwidth consumption and boosting network performance.

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/project_chipset/pi-zero.jpg" title="pi-zero" alt="Raspberry Pi Zero single-board computer showcasing compact low-power computing capabilities" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/project_chipset/pi-hole.png" title="pi-hole" alt="Pi-hole dashboard showing network-wide ad blocking statistics and DNS filtering configuration" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
  Picture 1: A Raspberry Pi Zero board, showcasing compact yet powerful computing.
  Picture 2: A screenshot of the Pi-hole setup, effectively blocking ads and filtering network traffic.
</div>
