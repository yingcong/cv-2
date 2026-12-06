---
title: "SGLang adds inference support for LongLive 2.0"
summary: "SGLang v0.5.16 added BF16 inference support for LongLive 2.0, our model for generating long, interactive videos."
date: 2026-07-25
authors:
  - admin
---

[SGLang v0.5.16](https://github.com/sgl-project/sglang/releases/tag/v0.5.16) added support for [LongLive 2.0](/publication/2026-chen-longlive-2-0/), our model for generating long videos that can respond to new prompts as they run.

The [merged integration](https://github.com/sgl-project/sglang/pull/27639) brings LongLive's causal, multi-shot video generation to SGLang Diffusion using the BF16 checkpoint. This is separate from the NVFP4 inference path described in the [paper](https://arxiv.org/abs/2605.18739).
