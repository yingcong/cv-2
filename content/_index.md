---
# Leave the homepage title empty to use the site title
title: ""
summary: 'Ying-Cong Chen | Assistant Professor at HKUST(GZ). Researching Self-Evolving & Long-Horizon Agents, Expert-in-the-Loop Workflows, and Multimodal Generative Models.'
date: 2022-10-24
type: landing

design:
  # Default section spacing
  spacing: "6rem"

sections:
  - block: resume-biography-3
    content:
      # Choose a user profile to display (a folder name within `content/authors/`)
      username: admin
      text: ""
      # # Show a call-to-action button under your biography? (optional)
      # button:
      #   text: Download CV
      #   url: uploads/resume.pdf
    design:
      css_class: dark homepage-biography
      background:
        color: black
        image:
          # Add your image background to `assets/media/`.
          filename: stacked-peaks.svg
          filters:
            brightness: 1.0
          size: cover
          position: center
          parallax: false
  - block: markdown
    id: real-world-impact
    content:
      title: 'Selected Real-World Impact'
      subtitle: ''
      text: |-
        Beyond academic publications, we actively translate our research into open-source infrastructure, real-world workflows, educational systems, and healthcare applications:

        - **Open-Source Infrastructure & Ecosystem Adoption:** Our ecosystem spans [67+ public repositories with 10K+ GitHub stars](/post/2026-open-source-milestone/). [Lotus](/publication/2025-he-lotus/) (ICLR 2025) has [native support in ComfyUI](https://github.com/Comfy-Org/ComfyUI/blob/master/comfy/model_base.py) and is used in [NVIDIA GenAI Creator Toolkit workflows](https://github.com/NVIDIA/NVIDIA-GenAI-Creator-Toolkit/blob/main/workflows/07-video-to-video/README.md). [LongLive 2.0](/post/2026-longlive-2-sglang/) is supported in SGLang. [SketchDream](https://hongbofu.people.ust.hk/doc/SketchDream_SIGGRAPH2024.pdf#page=6) uses [LucidDreamer](/publication/2024-liang-luciddreamer/)'s Interval Score Matching, and [REFRAME](https://github.com/MARVELOUSJI/REFRAME) uses [Ref-NeuS](/publication/2023-ge-refneus/) to initialize meshes. [PhysDrive](/publication/2025-wang-physdrive/) (NeurIPS 2025) is supported by [rPPG-Toolbox](https://github.com/ubicomplab/rPPG-Toolbox/blob/main/main.py) and was used for unseen-domain evaluation in the [CVPR 2026 SVC Challenge](https://openaccess.thecvf.com/content/CVPR2026W/SVC/papers/Zhu_SVC_2026_the_Second_Multimodal_Deception_Detection_Challenge_and_the_CVPRW_2026_paper.pdf#page=7).
        - **Creative Generation & Industrial Vision in Practice:** [TransPixeler](/post/2024-transpixeler/), developed with Adobe Research, contributed to transparent video generation in Adobe Firefly. [Kiss3DGen](/post/2025-kiss3dgen/) was one of the technologies behind Quwan's digital volunteer Xiaole for China's 15th National Games. In collaboration with SmartMore, we developed [Defect Spectrum](/publication/2024-yang-defect/) for industrial defect synthesis and [Ref-NeuS](/publication/2023-ge-refneus/) and [GNeRP](/publication/2024-li-gnerp/) for reflective 3D reconstruction.
        - **AI-Native Educational Systems (Bloom & FractFlow):** To extend structured expert guidance beyond scheduled lectures, we developed [Bloom](https://bloombook.cn/), an instructor-aligned interactive AI tutorial and diagnostic learning environment used in undergraduate Computer Vision teaching, alongside the [FractFlow](https://github.com/EnVision-Research/FractFlow) framework for hands-on system building.
        - **Non-Contact Physiological Sensing & Clinical AI:** Our healthcare AI research spans nocturnal breathing-based Parkinson's disease assessment ([Nature Medicine, 2022](/publication/2022-yang-parkinson/), featured in [*Nature Medicine*'s 2022 Year in Review](https://www.nature.com/articles/s41591-022-02146-x)), non-contact physiological and millimeter-wave sensing ([RhythmGaussian](/publication/2025-lu-rhythmguassian/), ICCV 2025 Highlight; [WaveBP](/post/2025-wavebp-distinguished-paper/), ACM IMWUT Distinguished Paper Award), and collaborative clinical foundation models for CT interpretation ([CARE](/publication/2026-zhuang-ct-foundation/)) and breast pathology ([BRAVE](/publication/2026-xu-breast-vision-pathology/)).
    design:
      columns: '1'
  - block: markdown
    id: prospective-students
    content:
      title: 'Prospective Students'
      subtitle: ''
      text: |-
        My current research is increasingly focused on self-evolving agents, expert-in-the-loop workflows, and AI systems grounded in real-world deployment and long-term data flywheels. I am especially interested in problems that cannot be solved by simply following existing papers, benchmarks, or publication-driven templates.

        I am looking for students who are willing to work on uncertain, long-horizon problems, care about real-world impact and durable technical value, and can stay focused without being driven solely by short-term metrics such as paper counts, internships, or resume building.

        We value long-term technical moats, strong system execution, and closed-loop validation in real scenarios over short-term metric optimization. If you resonate with this vision and want to build AI systems that truly matter, please read my full advising statement before reaching out.

        **Alumni:** Graduates and mentees from our group have gone on to research scientist roles at leading industry labs (including NVIDIA Research, Tencent, and Huawei), tech entrepreneurship, and doctoral programs at world-class universities (such as UC San Diego, UCL, Brown, Dartmouth, and HKUST).

        <a href="/prospective-students/">Read the full advising statement</a>
    design:
      columns: '1'
  # - block: collection
  #   id: papers
  #   content:
  #     title: Featured Publications
  #     filters:
  #       folders:
  #         - publication
  #       featured_only: true
  #   design:
  #     view: article-grid
  #     columns: 2

  - block: collection
    id: news
    content:
      title: Recent News
      subtitle: ''
      text: ''
      # Page type to display. E.g. post, talk, publication...
      page_type: post
      # Choose how many pages you would like to display (0 = all pages)
      count: 8
      # Filter on criteria
      filters:
        author: ""
        category: ""
        tag: ""
        exclude_featured: false
        exclude_future: false
        exclude_past: false
        publication_type: ""
      # Choose how many pages you would like to offset by
      offset: 0
      # Page order: descending (desc) or ascending (asc) date.
      order: desc
    design:
      # Choose a layout view
      view: date-title-summary
      # Reduce spacing
      spacing:
        padding: [0, 0, 0, 0]
  - block: collection
    id: publication
    content:
      title: Recent Publications
      count: 5
      text: ""
      filters:
        folders:
          - publication
        exclude_featured: false
        exclude_archive_only: true
    design:
      view: citation

  - block: markdown
    id: honors
    content:
      title: 'Honors & Recognition'
      subtitle: ''
      text: |-
        <ul>
        <li>National Youth Talent Program (Overseas)</li>
        <li><a href="https://elsevier.digitalcommonsdata.com/datasets/btchxktzyw/9">Stanford/Elsevier World’s Top 2% Scientists</a></li>
        <li>First Prize, CSIG Natural Science Award</li>
        <li><a href="https://dl.acm.org/doi/10.1145/3699781">ACM IMWUT Distinguished Paper Award</a> (WaveBP)</li>
        <li><a href="/post/2023-ref-neus/">ICCV Best Paper Award Nominee</a> (Ref-NeuS, Oral)</li>
        <li>First Prize, HKUST(GZ) Teaching Achievement Award (Undergraduate Education)</li>
        <li><a href="/post/2026-iccv-highlights/">ICCV 2025 Highlight Papers</a> (PRM, RhythmGaussian) &amp; <a href="/post/2025-luciddreamer/">CVPR 2024 Highlight Paper</a> (LucidDreamer)</li>
        <li><a href="https://arxiv.org/html/2608.04589v1#S3">CVPR EgoCross Challenge</a>: First Place in both Source-Limited and Open-Source tracks (DomainWiseInfer)</li>
        <li><a href="https://www.yingcong.me/post/2024-icra/">ICRA RoboDrive Challenge</a>: First Place, Track 1: Robust BEV Detection</li>
        <li><a href="https://infh.hkust-gz.edu.cn/blog/2026/07/20/信息枢纽科研卓越奖-教学卓越奖获奖名单/">HKUST(GZ) Information Hub Faculty Research Excellence Award</a></li>
        <li>Guangdong Association of Artificial Intelligence Science Progress Award（广东省人工智能学会科学进步奖）</li>
        <li>Guangdong Industrial Software Science and Technology Award（广东省工业软件科学技术奖）</li>
        <li><a href="https://www.ccf.org.cn/Chapters/Local_Activities/Chapter_News/2021-10-12/745143.shtml">First Prize, Second Guangdong Computer Science Young Scholars Academic Showcase</a> (CCF; 广东省第二届计算机青年学者学术秀)</li>
        <li><a href="https://cerg1.ugc.edu.hk/hkpfs/index.html">Hong Kong PhD Fellowship</a></li>
        </ul>
    design:
      columns: '1'

  # - block: collection
  #   id: demo
  #   content:
  #     title: Playground
  #     filters:
  #       folders:
  #         - demos
  #     count: 2
  #   design:
  #     view: article-grid
  #     columns: 2

  # - block: collection
  #   id: talks
  #   content:
  #     title: Recent & Upcoming Talks
  #     filters:
  #       folders:
  #         - event
  #   design:
  #     view: article-grid
  #     columns: 1

  # - block: cta-card
  #   demo: true # Only display this section in the Hugo Blox Builder demo site
  #   content:
  #     title: 👉 Build your own academic website like this
  #     text: |-
  #       This site is generated by Hugo Blox Builder - the FREE, Hugo-based open source website builder trusted by 250,000+ academics like you.

  #       <a class="github-button" href="https://github.com/HugoBlox/hugo-blox-builder" data-color-scheme="no-preference: light; light: light; dark: dark;" data-icon="octicon-star" data-size="large" data-show-count="true" aria-label="Star HugoBlox/hugo-blox-builder on GitHub">Star</a>

  #       Easily build anything with blocks - no-code required!
        
  #       From landing pages, second brains, and courses to academic resumés, conferences, and tech blogs.
  #     button:
  #       text: Get Started
  #       url: https://hugoblox.com/templates/
  #   design:
  #     card:
  #       # Card background color (CSS class)
  #       css_class: "bg-primary-700"
  #       css_style: ""
---
