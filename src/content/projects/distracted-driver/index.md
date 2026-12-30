---
title: "Distracted Driver Detection"
description: "Looks at a photo of a driver and says what they are doing, like texting, drinking or reaching behind."
date: "Oct 12 2022"
order: 5
repoURL: "https://github.com/samyak24jain/distracted-driver-detection"
image: "/projects/distracted-driver.svg"
---

This model looks at a photo of a driver and picks one of ten things they could be
doing, from driving safely to texting, drinking or reaching behind.

We trained a small neural network of our own and also fine-tuned EfficientNetB3.
Both got about 99% right on photos held back from the
[State Farm dataset](https://www.kaggle.com/c/state-farm-distracted-driver-detection/data).
Then we looked at which part of each photo the model was paying attention to.
