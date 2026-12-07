/**
 * Project configuration. Every project on the site is described here, nowhere else.
 *
 * Rule for this file: only write what the project's own source code or docs show.
 * The source folder for each entry is noted above it. Statuses:
 *   published   shown everywhere
 *   in-progress shown everywhere, with an "in progress" badge
 *   draft       shown only in `npm run dev`, hidden in production builds
 */

export type PipelineStage = { label: string; sub?: string }

export type ProjectPreview =
  /** A real screenshot or chart: put the file in public/projects/<slug>/ */
  | { kind: 'image'; src: string; alt: string; light?: boolean }
  /** A bespoke React diagram registered in components/projects/previews.tsx */
  | { kind: 'diagram'; id: string; alt: string }
  /** A generic animated flow diagram, drawn from up to 6 stages */
  | { kind: 'pipeline'; stages: PipelineStage[]; alt: string }
  | { kind: 'none' }

export type Project = {
  slug: string
  status: 'published' | 'in-progress' | 'draft'
  title: string
  /** One-line hook shown on the card */
  tagline: string
  year: string
  domain: string
  /** Shown as a small label, e.g. for work done with collaborators */
  credit?: string
  stack: string[]
  highlights: string[]
  links: { github?: string; demo?: string }
  preview: ProjectPreview
  detail?: {
    /** Larger figure for the case study; defaults to `preview` */
    figure?: ProjectPreview
    overview: string
    problem: string
    solution: string[]
    architecture: { summary: string; points: { label: string; body: string }[] }
    decisions: { title: string; body: string }[]
    gallery?: { src: string; alt: string; caption?: string }[]
    /** Honest notes on what is incomplete or what comes next */
    next?: string[]
  }
}

export const projects: Project[] = [
  // ── sem-6-privacy-preserving-auction-system ──────────────────────────────
  {
    slug: 'privacy-preserving-auction',
    status: 'published',
    title: 'Privacy-Preserving Cloud Auction',
    tagline:
      'A sealed-bid auction platform where every bid is masked, committed and signed in the browser before it reaches the cloud.',
    year: '2026',
    domain: 'Applied cryptography · Cloud · ML',
    stack: [
      'React',
      'TypeScript',
      'Web Crypto API',
      'Node.js',
      'Express',
      'Python',
      'scikit-learn',
      'Cloud Run',
      'Pub/Sub',
      'Firestore',
      'Cloud Storage',
      'Cloud Functions',
      'Firebase Auth',
      'Docker',
    ],
    highlights: [
      'ECDH P-256 key agreement with HKDF-derived keys for masking, commitments and video encryption, all running client-side through Web Crypto.',
      'HMAC-SHA256 bid commitments and ECDSA signatures, verified by the auction service before a bid is accepted.',
      'A Merkle tree built over all commitments, so any bidder can verify their bid was included.',
      'IsolationForest anomaly detection over 10 behavioural features, computed on masked values only.',
    ],
    links: { github: 'https://github.com/Anirudh-SK2808/CRYPTO' },
    preview: {
      kind: 'pipeline',
      alt: 'Bid flow: the browser masks, commits and signs a bid, the auction service verifies and stores it, Pub/Sub carries the event, and audit and anomaly jobs check it.',
      stages: [
        { label: 'Browser', sub: 'mask · commit · sign' },
        { label: 'auction-service', sub: 'verify · Cloud Run' },
        { label: 'Firestore', sub: 'masked bids only' },
        { label: 'Pub/Sub', sub: 'bid-events-v2' },
        { label: 'Anomaly fn', sub: 'IsolationForest' },
        { label: 'Merkle audit', sub: 'daily · public proofs' },
      ],
    },
    detail: {
      figure: {
        kind: 'diagram',
        id: 'auction-architecture',
        alt: 'Architecture diagram: browser crypto layer talking to auction and audit services on Cloud Run, Pub/Sub, a scheduled anomaly-detection function, Firestore and Cloud Storage.',
      },
      overview:
        'A serverless sealed-bid auction on Google Cloud (asia-south1). The React client does the cryptography: it agrees a key with the auction, masks the bid, commits to it and signs the payload. The backend services then store, audit and analyse bids without seeing the amounts while the auction is open.',
      problem:
        'In an online sealed-bid auction the platform operator normally sees every bid as it arrives, which means bidders have to trust the operator not to leak or act on them. Auditing is usually opaque too: a bidder can’t check on their own that their bid was counted.',
      solution: [
        'The browser fetches the auction’s ECDH public key, derives a shared secret, and uses HKDF to split it into separate keys for bid masking, commitments and video encryption.',
        'The bid amount is transformed with a keyed, order-preserving affine mask, then bound with an HMAC-SHA256 commitment and signed with an ephemeral ECDSA key.',
        'Optional video bids are encrypted with AES-256-GCM in the browser and uploaded straight to Cloud Storage through a V4 signed URL, so video bytes never pass through the API.',
        'The auction service verifies the signature, stores only masked values and commitments in Firestore, and publishes a bid event to Pub/Sub.',
        'When the auction closes, the service re-derives each bidder’s masking key and unmasks the bids to declare the winner.',
      ],
      architecture: {
        summary:
          'Three Node.js / Python workloads on Cloud Run and Cloud Functions, connected through Pub/Sub, Firestore and Cloud Storage, with a static React frontend on Firebase Hosting.',
        points: [
          {
            label: 'auction-service',
            body: 'Express on Cloud Run. Issues per-auction public keys and signed upload URLs, verifies signatures, records bids, publishes events, and declares winners.',
          },
          {
            label: 'audit-service',
            body: 'Express on Cloud Run. Cloud Scheduler triggers a daily Merkle-tree build over bid commitments. Roots and proofs go to Cloud Storage and Firestore, and a public endpoint verifies inclusion proofs.',
          },
          {
            label: 'anomaly-detection',
            body: 'A Python 3.11 Cloud Function on a 5-minute schedule. Extracts 10 features per bid (burst count, inter-bid time, z-score, cross-bidder similarity, increment uniformity and more) and scores them with scikit-learn IsolationForest.',
          },
          {
            label: 'data plane',
            body: 'Firestore rules block every client write, so only the services write, through the Admin SDK. Bidders can read only their own bids, and admin access comes from a Firebase Auth custom claim.',
          },
        ],
      },
      decisions: [
        {
          title: 'Order-preserving masking over full homomorphic encryption',
          body: 'A keyed affine transform is cheap enough to run on every bid in the browser and keeps amounts unreadable at rest. The trade-off is that it’s a mask, not a proof system: the service unmasks at close to pick the winner.',
        },
        {
          title: 'Separate keys per purpose with HKDF',
          body: 'Masking, commitment and video keys come from one ECDH secret with distinct HKDF info labels, so compromising one key doesn’t expose the others.',
        },
        {
          title: 'Signed URLs for encrypted video',
          body: 'Large uploads go from browser to Cloud Storage directly. That keeps Cloud Run requests small and short, and the API never handles video plaintext or ciphertext.',
        },
        {
          title: 'Merkle tree for public verifiability',
          body: 'Each bidder gets an inclusion proof against a published root, so they can confirm their committed bid was counted without trusting the operator’s word.',
        },
        {
          title: 'One image for local and cloud',
          body: 'Services read PORT from the environment, so the same container runs under docker compose on 8081/8082 and on Cloud Run on 8080.',
        },
      ],
      next: [
        'Connect the streaming Pub/Sub consumer (ml-service) to the trained IsolationForest. Today the scheduled Cloud Function does the scoring.',
        'Narrow the service account from a broad editor role to the specific Firestore, Storage and Pub/Sub roles it needs.',
        'Authenticate scheduler and function calls with OIDC identity alone, and drop the shared admin key.',
      ],
    },
  },

  // ── sem-6-fog-kubernetes-pod ─────────────────────────────────────────────
  {
    slug: 'fog-energy-analytics',
    status: 'published',
    title: 'Fog Energy Analytics',
    tagline:
      'An edge–fog–cloud IoT pipeline on k3s that forecasts household solar and load and flags anomalies locally, sending only results to AWS.',
    year: '2026',
    domain: 'IoT · Kubernetes · Time-series ML',
    stack: [
      'Python',
      'Kubernetes (k3s)',
      'Docker',
      'MQTT',
      'Mosquitto',
      'Flask',
      'scikit-learn',
      'LightGBM',
      'XGBoost',
      'AWS IoT Core',
      'S3',
      'DynamoDB',
    ],
    highlights: [
      'Eight Deployments in their own namespace with ConfigMaps and ClusterIP Services, so pods discover each other by DNS name.',
      '15- and 30-minute forecasts for solar and load from a family of regressors (ridge, elastic net, AdaBoost, GBR, HistGB, LightGBM, XGBoost).',
      'Per-signal anomaly detection with IsolationForest and EllipticEnvelope, plus an alert when predicted load passes 2,600 W.',
      'Inference pod with a startup probe for slow model loading, a readiness probe, 1 Gi → 4 Gi memory, and zero-downtime rolling updates.',
    ],
    links: { github: 'https://github.com/Anirudh-SK2808/FOG' },
    preview: {
      kind: 'pipeline',
      alt: 'Pipeline: simulated ESP32 sensors publish over MQTT to Mosquitto; the fog layer collects, preprocesses and runs ML inference; results go to AWS.',
      stages: [
        { label: 'ESP32 sensors', sub: 'simulated · MQTT' },
        { label: 'Mosquitto', sub: 'broker :1883' },
        { label: 'Collector', sub: 'subscribe · buffer' },
        { label: 'Preprocessor', sub: 'clean · normalise' },
        { label: 'ML inference', sub: 'forecast · anomaly' },
        { label: 'AWS', sub: 'S3 · IoT · DynamoDB' },
      ],
    },
    detail: {
      overview:
        'A smart-energy monitoring pipeline for homes with solar panels. Simulated ESP32 devices publish solar generation and household load over MQTT. A fog layer running on a k3s cluster cleans the data, forecasts the next 15 and 30 minutes, detects anomalies and raises alerts. Only processed results go upstream to AWS.',
      problem:
        'Streaming every raw sensor reading to the cloud costs bandwidth, and any alerting that depends on the cloud stops when the internet connection drops. Households and operators want early warnings, such as a failing panel or abnormal consumption, close to where the data is produced.',
      solution: [
        'Two ESP32 simulator services publish solar and load power readings to a Mosquitto broker inside the cluster.',
        'A data-collector and a preprocessor clean and normalise the stream before it reaches the models.',
        'The ML inference service loads pre-trained forecasters for 15- and 30-minute horizons, plus IsolationForest and EllipticEnvelope detectors per signal, and serves the latest values, time series and anomaly history over a Flask API.',
        'An alert manager reacts to detected anomalies and to forecasts over the configured power limit.',
        'A cloud forwarder batches processed data to S3 and publishes to AWS IoT Core. Predictions are written to DynamoDB.',
      ],
      architecture: {
        summary:
          'Everything runs in one Kubernetes namespace as eight Deployments, applied with Kustomize and managed by deploy, status and teardown scripts.',
        points: [
          {
            label: 'edge (simulated)',
            body: 'Two ESP32 simulator pods stand in for physical sensors, so the whole pipeline runs on one machine.',
          },
          {
            label: 'fog services',
            body: 'Mosquitto, data-collector, preprocessor, ml-inference and alert-manager, each a Deployment with its own ConfigMap. Services talk by cluster DNS name.',
          },
          {
            label: 'ml-inference',
            body: 'The heaviest pod. Models are baked into the image, memory is requested at 1 Gi with a 4 Gi limit, a startup probe allows time for model loading, and the rolling update keeps maxUnavailable at 0.',
          },
          {
            label: 'cloud',
            body: 'A cloud-forwarder pod pushes batched data to S3 and AWS IoT Core using X.509 certificate paths. ml-inference writes predictions to a DynamoDB table.',
          },
        ],
      },
      decisions: [
        {
          title: 'Process at the fog layer, not in the cloud',
          body: 'Raw readings stay local and only useful results go upstream. That saves bandwidth, and alerting keeps working if the uplink drops.',
        },
        {
          title: 'Startup probe for the model-heavy pod',
          body: 'Loading many serialised models takes time. A startup probe stops the liveness probe from killing the container while models are still loading.',
        },
        {
          title: 'Single inference replica, on purpose',
          body: 'The inference service keeps rolling windows in memory and runs an MQTT listener in the same process. Scaling out would first require moving that state to a shared store.',
        },
        {
          title: 'Configuration outside the images',
          body: 'Broker addresses, thresholds and AWS settings come from ConfigMaps and environment variables, so the same images can be redeployed with different settings.',
        },
      ],
      next: [
        'Wire alert notifications to a delivery channel such as SNS.',
        'Move rolling-window state out of process so the inference service can run more than one replica.',
        'Replace the ESP32 simulators with physical devices.',
      ],
    },
  },

  // ── sem-5-vm-migration (commit history under a collaborator's account) ───
  {
    slug: 'cloudpulse',
    status: 'published',
    title: 'CloudPulse',
    tagline:
      'AI-driven VM placement and migration across four cloud regions, using K-Means to group workloads and NSGA-II to search for Pareto-optimal moves.',
    year: '2025',
    domain: 'Cloud optimisation · Evolutionary algorithms',
    credit: 'Team project',
    stack: ['Python', 'scikit-learn', 'NSGA-II', 'K-Means', 'Streamlit', 'Plotly', 'pandas'],
    highlights: [
      'K-Means (k = 3) labels VMs as low, optimal or overloaded, with silhouette scoring for cluster quality.',
      'A hand-written NSGA-II balances CPU, memory, network, SLA compliance and migration cost.',
      'Seven load-balancing strategies to compare, from round robin to CPU- and memory-aware routing.',
      'A hash-chained, proof-of-work audit ledger records every VM event, migration and alert.',
    ],
    links: {},
    preview: {
      kind: 'pipeline',
      alt: 'Pipeline: a simulated multi-region VM fleet feeds K-Means grouping, then NSGA-II optimisation, migration execution and an audit ledger, all shown on a Streamlit dashboard.',
      stages: [
        { label: 'VM fleet', sub: 'simulated · 4 regions' },
        { label: 'K-Means', sub: 'k = 3 · silhouette' },
        { label: 'NSGA-II', sub: 'Pareto search' },
        { label: 'Migrations', sub: 'top-priority moves' },
        { label: 'Audit ledger', sub: 'hash-chained · PoW' },
        { label: 'Dashboard', sub: 'Streamlit · Plotly' },
      ],
    },
    detail: {
      overview:
        'CloudPulse decides where virtual machines should run and when to move them. It monitors a simulated fleet across us-east-1, us-west-2, eu-west-1 and ap-southeast-1, groups VMs by workload, searches for better placements with a multi-objective genetic algorithm, and executes the highest-priority migrations. Everything is shown in a live Streamlit dashboard.',
      problem:
        'Balancing load across a multi-region fleet involves goals that pull against each other. Evening out CPU and memory usually means moving more VMs, and every cross-region move costs money and risks SLA violations. A single weighted score hides those trade-offs.',
      solution: [
        'A VM simulator generates CPU, memory, IO and network metrics per VM across four regions, so the algorithms can be tested under controlled load.',
        'On a regular optimisation cycle (30 seconds by default), K-Means groups VMs into low, optimal and overloaded clusters. Those groups become constraints that prune the search.',
        'NSGA-II evolves a population of placements, scoring each on CPU balance, memory balance, network distribution, SLA compliance and migration cost, and keeps the non-dominated set.',
        'The top-priority migrations are validated and executed. Alerts fire on configurable CPU, memory, IO and network thresholds, checked every 10 seconds.',
        'Every VM event, migration and alert is mined into a proof-of-work ledger that can be verified afterwards.',
      ],
      architecture: {
        summary:
          'A single Python application split into focused modules, driven by a Streamlit dashboard.',
        points: [
          { label: 'vm_simulator', body: 'Multi-region fleet with per-VM resource metrics and status.' },
          { label: 'ai_optimizer', body: 'K-Means pre-grouping with standardised features and silhouette scoring.' },
          { label: 'multi_objective_optimizer', body: 'NSGA-II implementation, objective functions, and migration planning.' },
          { label: 'load_balancer · alert_system', body: 'Seven routing strategies with health checks, plus a threshold-based alerting loop.' },
          { label: 'blockchain_logger', body: 'Hash-chained blocks with adjustable proof-of-work difficulty and chain verification.' },
        ],
      },
      decisions: [
        {
          title: 'Pareto front instead of a weighted sum',
          body: 'NSGA-II keeps every non-dominated placement and uses crowding distance to keep them spread out, so the trade-off between balance and migration cost stays visible.',
        },
        {
          title: 'Cluster first, then search',
          body: 'An overloaded VM should move and an optimal one usually shouldn’t. Turning K-Means groups into constraints stops the genetic algorithm wasting generations on obviously bad placements.',
        },
        {
          title: 'Simulation by design',
          body: 'A simulated fleet makes load scenarios repeatable, which is what you need to compare optimisation strategies fairly.',
        },
      ],
      next: [
        'Replace the simulator with real metrics, for example from CloudWatch.',
        'Express the placement scoring as a Kubernetes scheduler or descheduler policy.',
      ],
    },
  },

  // ── SLM/Recommendation_System (evolved from sem-6-NOSQL-PJT-1) ───────────
  {
    slug: 'arv-mmoe-recommender',
    status: 'published',
    title: 'ARV-MMoE: On-Device Sequential Recommendation',
    tagline:
      'A multi-objective Transformer recommender with objective-conditioned expert routing, evaluated on two datasets and running fully on a phone.',
    year: '2026',
    domain: 'Recommender systems · Deep learning research',
    credit: 'Research collaboration',
    stack: ['Python', 'PyTorch', 'Transformer', 'Mixture-of-Experts', 'GradNorm', 'ONNX', 'onnxruntime-web', 'pytest'],
    highlights: [
      'A Transformer backbone whose four training objectives share experts through one objective-conditioned router (ARV-MMoE).',
      'Full-catalogue ranking on MovieLens-20M and Amazon Beauty with three seeds, paired significance tests and Holm correction.',
      'Ranks a 26,744-movie catalogue in about 79 ms on a mid-range Android phone in the browser, with no server.',
      'Gradient-conflict diagnostics showing why loss balancing helps on one dataset and hurts on the other.',
    ],
    links: {},
    preview: {
      kind: 'pipeline',
      alt: 'Model flow: item and positional embeddings feed a causal Transformer backbone, then ARV-MMoE expert routing, four objective heads, and export to ONNX for on-device inference.',
      stages: [
        { label: 'Interactions', sub: 'user item sequence' },
        { label: 'Embeddings', sub: 'item · position · meta' },
        { label: 'Transformer', sub: 'causal · pre-LN' },
        { label: 'ARV-MMoE', sub: 'routed experts' },
        { label: '4 objectives', sub: 'GradNorm-balanced' },
        { label: 'On-device', sub: 'ONNX · browser' },
      ],
    },
    detail: {
      overview:
        'A sequential recommender that predicts what a user will interact with next from their history. It combines a causal Transformer backbone with Adaptive Routing Vector Mixture-of-Experts (ARV-MMoE) and GradNorm loss balancing, and is evaluated on MovieLens-20M and Amazon Beauty 2014. The trained model is exported to ONNX and runs on a phone, so a user’s history never leaves the device.',
      problem:
        'Training a recommender on several objectives at once (next item, multi-step, masked item, contrastive) can help, but the objectives’ gradients can interfere with each other. Server-side recommendation also means sending every user’s history to a server.',
      solution: [
        'Four objectives share a pool of experts through a single router conditioned on the objective, which needs about 70% fewer routing parameters than conventional MMoE.',
        'GradNorm adjusts the loss weights during training. Gradient diagnostics measure where the objectives actually conflict.',
        'Evaluation ranks every item in the catalogue (no sampled negatives) under a leave-one-out split, with three seeds, per-user paired tests and Holm correction.',
        'Ablation studies cover routing variants, each objective, router conditioning, metadata, expert count and sequence length.',
        'The deployed graph runs the experts at one position, cutting FLOPs by 37% with identical scores, and runs in Chrome through onnxruntime-web.',
      ],
      architecture: {
        summary:
          'A config-driven research codebase with separate stages for data, training, ablations, evaluation and an on-device demo, written up as a paper.',
        points: [
          { label: 'models', body: 'Pre-LN causal Transformer backbone with optional metadata projection, MMoE and ARV-MMoE routing heads.' },
          { label: 'training', body: 'Pretraining, GradNorm, gradient projection and an ablation runner that re-scores saved checkpoints.' },
          { label: 'evaluation', body: 'Full-catalogue NDCG and recall, long-tail analysis, efficiency and latency reports, routing and gradient diagnostics.' },
          { label: 'demo', body: 'A browser demo for phones that loads the ONNX model and scores the whole catalogue locally.' },
        ],
      },
      decisions: [
        {
          title: 'Full-catalogue ranking',
          body: 'Ranking against every item, rather than 100 sampled negatives, is stricter and avoids the known biases of sampled metrics.',
        },
        {
          title: 'Configuration fixed before the test runs',
          body: 'The reference configuration was chosen in advance. Expert-count and sequence-length studies were planned as sensitivity checks, not used to tune on test results.',
        },
        {
          title: 'Report the negative result too',
          body: 'GradNorm improves MovieLens but hurts the much sparser Beauty dataset. The diagnostics explain why, and the write-up says so plainly.',
        },
      ],
      next: [
        'An earlier phase of this work (sem-6) explored NCF, DeepFM and Transformer recommenders with LoRA adapters and federated fine-tuning.',
      ],
    },
  },

  // ── sem-5-software/SOFTWARE ──────────────────────────────────────────────
  {
    slug: 'prod-ai',
    status: 'published',
    title: 'Prod AI',
    tagline:
      'A productivity and wellbeing app with tasks, habits, mood, focus sessions and Gemini-powered suggestions, shipped as a Docker Compose stack.',
    year: '2025',
    domain: 'Full-stack · DevOps',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Gemini API', 'JWT', 'Docker', 'Nginx', 'winston'],
    highlights: [
      'An Express REST API with 52 endpoints covering tasks, goals, habits, mood, focus sessions, calendar, reports and AI.',
      'JWT authentication with bcrypt-hashed passwords.',
      'AI suggestions that fall back to sensible defaults when the model API is unavailable.',
      'Multi-stage frontend image behind Nginx, and a non-root backend with dumb-init and a health check.',
    ],
    links: { github: 'https://github.com/Anirudh-SK2808/SOFTWARE' },
    preview: {
      kind: 'pipeline',
      alt: 'Request flow: the browser reaches Nginx, which serves the React build and proxies the API to an Express backend on MongoDB, with Gemini for AI features and Redis in the stack.',
      stages: [
        { label: 'Browser', sub: 'React · TypeScript' },
        { label: 'Nginx', sub: 'static · /api proxy' },
        { label: 'Express API', sub: '52 endpoints · JWT' },
        { label: 'MongoDB', sub: 'Mongoose models' },
        { label: 'Gemini', sub: 'suggestions · chat' },
        { label: 'Redis', sub: 'in the stack' },
      ],
    },
    detail: {
      overview:
        'A personal productivity and wellbeing app. Users plan tasks and goals, check in on habits, log their mood, run timed focus sessions, and get AI suggestions and summaries. It runs as containerised services with Docker Compose.',
      problem:
        'Students and professionals tend to spread planning, habit tracking and wellbeing across several apps, with nothing connecting them. Useful suggestions need all of that context in one place.',
      solution: [
        'A React + TypeScript frontend with pages for the dashboard, tasks and goals, habits and mood, focus room, calendar, AI assistant and reports.',
        'An Express API on MongoDB with JWT authentication and bcrypt password hashing.',
        'An AI service that calls Gemini for chat, task suggestions and quick wins, and returns contextual fallback responses when the call fails.',
        'Structured logging with winston, plus centralised error handling.',
        'A Docker Compose stack: Nginx serves the static build and reverse-proxies the API, next to the Node backend and a Redis container.',
      ],
      architecture: {
        summary: 'Containerised services on a shared Docker network. The API is a modular monolith with clear route groups.',
        points: [
          { label: 'frontend', body: 'Multi-stage build: Node builds the app, and only the static output ships in an Nginx image.' },
          { label: 'backend', body: 'Node 18 Alpine image running as a non-root user under dumb-init, with a container health check.' },
          { label: 'data', body: 'MongoDB through Mongoose with connection lifecycle logging. A Redis container is part of the Compose stack.' },
        ],
      },
      decisions: [
        {
          title: 'dumb-init in the backend image',
          body: 'Node doesn’t handle signals well as PID 1. dumb-init forwards SIGTERM so the server shuts down cleanly when a container stops.',
        },
        {
          title: 'Graceful AI degradation',
          body: 'The model API is the least reliable dependency, so AI routes catch failures and return useful defaults instead of erroring.',
        },
        {
          title: 'Modular monolith, not microservices',
          body: 'One API with well-separated route groups is simpler to run. The slow, differently-scaling AI routes would be the first to split out if needed.',
        },
      ],
      next: [
        'Use Redis for caching dashboard aggregates, JWT revocation and shared rate limiting. It runs in the stack but isn’t used by the API yet.',
        'Run the Compose stack behind a load balancer across availability zones (designed, not deployed).',
      ],
    },
  },

  // ── sem-7-embedded (Embedded + embedded2_jetson) ─────────────────────────
  {
    slug: 'classroom-monitor',
    status: 'published',
    title: 'Classroom Behaviour Monitor',
    tagline:
      'Real-time YOLO behaviour detection and tracking for classroom video, tuned for edge hardware from Raspberry Pi to NVIDIA Jetson.',
    year: '2026',
    domain: 'Computer vision · Edge AI',
    stack: ['Python', 'YOLOv8', 'Ultralytics', 'ByteTrack', 'OpenCV', 'NCNN', 'TensorRT', 'Flask', 'SQLite', 'Docker'],
    highlights: [
      'One YOLO model detects students and classifies 12 behaviours (writing, reading, hand-raising, phone use, sleeping and more) in a single pass.',
      'ByteTrack / BoT-SORT keep stable IDs across frames, with behaviour smoothed over a rolling window.',
      'Movement zones, occupancy counts, and an alert when a flagged behaviour persists for 5 seconds.',
      'Exported to NCNN for Pi CPU inference and to a TensorRT FP16 engine for Jetson GPUs, with a thermal guard that drops the frame rate when the board runs hot.',
    ],
    links: { github: 'https://github.com/Anirudh-SK2808/Embedded' },
    preview: {
      kind: 'pipeline',
      alt: 'Pipeline: camera frames go through YOLO detection, tracking, movement and occupancy analysis, a SQLite analytics store, and a Flask dashboard with alerts.',
      stages: [
        { label: 'Camera', sub: 'CSI · USB · RTSP' },
        { label: 'YOLO', sub: '12 behaviour classes' },
        { label: 'Tracker', sub: 'ByteTrack · IDs' },
        { label: 'Analytics', sub: 'zones · occupancy' },
        { label: 'SQLite', sub: 'batched writes' },
        { label: 'Dashboard', sub: 'Flask · 5 s alerts' },
      ],
    },
    detail: {
      overview:
        'A system that watches a classroom camera feed, classifies each student’s behaviour per frame, tracks individuals across frames, and shows live and historical analytics in a web dashboard. It’s built for edge hardware: one pipeline targets the Raspberry Pi’s CPU, another runs on NVIDIA Jetson GPUs.',
      problem:
        'Understanding engagement in a classroom normally means manual observation. Doing it automatically needs detection, identity tracking and analytics running in real time on cheap hardware next to the camera, not in the cloud.',
      solution: [
        'A YOLOv8 model trained on a 12-class student-behaviour dataset does detection and behaviour classification in one forward pass.',
        'A track registry assigns stable IDs and smooths each student’s behaviour using the mode of the last N frames.',
        'Movement analysis maps displacement onto a 3×3 zone grid, and an occupancy tracker reports current, peak and average headcount.',
        'An analytics engine batches rows into SQLite, and a background monitor raises alerts when a flagged behaviour lasts past a threshold.',
        'Deployment pipelines export the model to INT8 NCNN for the Pi and build a TensorRT FP16 engine on the Jetson, with GStreamer capture for CSI cameras.',
      ],
      architecture: {
        summary: 'A single-process pipeline of small modules, each owning one stage, behind a Flask dashboard.',
        points: [
          { label: 'detector · tracker', body: 'YOLO inference plus ByteTrack with per-person box merging and track expiry counted in processed frames.' },
          { label: 'movement · occupancy', body: 'Moving/still classification, zone mapping and headcount statistics.' },
          { label: 'analytics · database', body: 'Batched SQLite writes. The Jetson build stores every 3rd frame and always keeps entry and exit events.' },
          { label: 'thermal (Jetson)', body: 'Reads board temperatures and automatically drops from 30 to 15 fps when the device gets hot.' },
        ],
      },
      decisions: [
        {
          title: 'One model instead of detector + classifier',
          body: 'A single YOLO pass that outputs behaviour classes directly halves the per-frame work, which matters on edge hardware.',
        },
        {
          title: 'Runtime per device',
          body: 'NCNN is the fastest YOLO runtime on Pi CPUs, and TensorRT is the fastest on Jetson GPUs. The same app runs on both with a config switch.',
        },
        {
          title: 'Smoothing over flicker',
          body: 'Per-frame labels jitter. Taking the mode over a rolling window gives stable behaviour labels for analytics and alerts.',
        },
      ],
      next: ['Benchmark both targets on real hardware. Jetson frame rates in the docs are still estimates, and tools/benchmark.py measures the real number.'],
    },
  },

  // ── sem-7-AMAUN/AMAUN ────────────────────────────────────────────────────
  {
    slug: 'amaun',
    status: 'in-progress',
    title: 'AMAUN',
    tagline:
      'A federated continual-learning framework that decides whether a new NLP task should reuse, fuse or create a LoRA adapter.',
    year: '2026',
    domain: 'LLM research · Continual learning',
    credit: 'Research collaboration',
    stack: ['Python', 'PyTorch', 'Hugging Face', 'PEFT', 'LoRA / QLoRA', 'Qwen2.5', 'Federated learning', 'pytest'],
    highlights: [
      'A utility network over 54 task features chooses REUSE, FUSE or CREATE for each incoming task.',
      'Layer-wise learnable adapter fusion with knowledge distillation from the pre-merge adapter.',
      'Typed data-split guards: the manager sees only support data and the evaluator sees only test data.',
      'Implementation verified by 274 offline tests. Experiments haven’t been run yet.',
    ],
    links: { github: 'https://github.com/Anirudh-SK2808/AMAUN' },
    preview: {
      kind: 'pipeline',
      alt: 'Decision flow: a new task is represented as features, scored by a utility network, and routed to reuse an adapter, fuse adapters, or create a new one, then shared through federated averaging.',
      stages: [
        { label: 'New task', sub: 'support split only' },
        { label: 'Features', sub: '7 families · 54' },
        { label: 'Utility net', sub: 'monotone scoring' },
        { label: 'Decide', sub: 'reuse · fuse · create' },
        { label: 'Adapters', sub: 'LoRA repository' },
        { label: 'Federate', sub: 'gated FedAvg' },
      ],
    },
    detail: {
      overview:
        'AMAUN (Adaptive Multi-criteria Adapter Utility Network) manages LoRA adapters for a frozen language model as new tasks arrive. For each task it decides whether to reuse an existing adapter, fuse several, or train a new one, aiming to control adapter growth and limit forgetting. A federated layer shares compatible adapters between clients.',
      problem:
        'Training a new adapter for every task makes the adapter library grow without bound, while forcing tasks to share one adapter causes forgetting. Deciding between the two needs measurable criteria, not a fixed rule.',
      solution: [
        'Seven independently toggleable feature families describe each task (54 features), computed from support data only.',
        'A utility network scores candidate actions with monotone scalarisation. Thresholds are selected from data rather than hand-picked.',
        'Fusion is exact at the weight-delta level, with learnable per-layer mixing and distillation from the pre-merge adapter.',
        'A continual runner tracks average performance, forgetting, and backward and forward transfer.',
        'Baselines, 12 ablations and statistics (at least 3 seeds, paired bootstrap, effect sizes) are wired in, and dummy, smoke and full run modes keep results from test runs separate from reportable ones.',
      ],
      architecture: {
        summary: 'An installable Python package with one module per concern and a large offline test suite.',
        points: [
          { label: 'models · training', body: 'Frozen Qwen2.5 backbone with fingerprint checks, and one LoRA/QLoRA loop shared by every arm.' },
          { label: 'manager · features', body: 'Task representation, feature families, utility network and the REUSE/FUSE/CREATE decision.' },
          { label: 'fusion · federated', body: 'Layer-wise fusion with KD, and compatibility-gated delta-level FedAvg with measured payload sizes.' },
          { label: 'evaluation', body: 'Continual-learning metrics and statistics, with guards against test-set leakage into decisions.' },
        ],
      },
      decisions: [
        {
          title: 'No numbers until a real run',
          body: '“Implementation complete, no experiment run” is stated up front. Only the full run mode is allowed to produce reportable results.',
        },
        {
          title: 'Leakage made structurally impossible',
          body: 'Splits are typed and access-guarded, and tests check that no decision ever touches test data.',
        },
      ],
      next: ['Close the open research decisions that block the headline experiment, then run the full study on the 7B backbone.'],
    },
  },

  // ── sem-7-BA ─────────────────────────────────────────────────────────────
  {
    slug: 'sales-forecasting',
    status: 'published',
    title: 'Retail Sales Forecasting & Inventory Segmentation',
    tagline:
      'Time-series forecasting with ARIMA and Prophet, plus ABC–XYZ segmentation to decide which products need the closest stock control.',
    year: '2026',
    domain: 'Business analytics · Forecasting',
    stack: ['Python', 'pandas', 'statsmodels', 'pmdarima', 'Prophet', 'matplotlib', 'seaborn', 'Power BI'],
    highlights: [
      'Daily and monthly aggregation by category and SKU from consolidated sales data.',
      'ABC analysis by revenue share and XYZ analysis by demand variability, combined into a nine-segment matrix.',
      'Stationarity checks (ADF), ACF/PACF analysis, auto-ARIMA and Prophet forecasts per category, with residual diagnostics.',
      'A star-schema export (fact and dimension tables) for a Power BI dashboard.',
    ],
    links: {},
    preview: {
      kind: 'image',
      src: '/projects/sales-forecasting/prophet-beverage.png',
      alt: 'Prophet forecast for the Beverage category: daily observations with the fitted weekly-seasonal trend and uncertainty band, projected into December 2025.',
      light: true,
    },
    detail: {
      overview:
        'An analytics study of retail sales data that forecasts category demand and segments products for inventory control. The analysis runs in a Jupyter notebook, and the prepared data feeds a Power BI dashboard.',
      problem:
        'Treating every product the same wastes inventory effort. High-revenue items with erratic demand need close attention, while stable low-value items can be restocked on a simple schedule. That requires both a demand forecast and a principled way to segment products.',
      solution: [
        'Clean and standardise the sales data, then aggregate it daily and monthly by category and product.',
        'Rank SKUs by cumulative revenue share (ABC), and classify demand variability per SKU (XYZ).',
        'Combine the two into an ABC–XYZ matrix that shows which products need the closest control.',
        'Test each category series for stationarity, inspect ACF and PACF, fit auto-ARIMA and Prophet, and compare them on RMSE and MAPE.',
        'Export fact and dimension tables for a Power BI dashboard.',
      ],
      architecture: {
        summary: 'A reproducible notebook pipeline, organised in numbered sections, that writes every chart and table to an outputs folder.',
        points: [
          { label: 'data prep', body: 'Load, clean and aggregate; export daily and monthly tables.' },
          { label: 'segmentation', body: 'ABC, XYZ and the combined segment matrix, with charts.' },
          { label: 'forecasting', body: 'ADF tests, ACF/PACF, auto-ARIMA, Prophet with component plots, residual diagnostics and accuracy tables.' },
          { label: 'BI', body: 'Star-schema CSVs (Fact_Sales, Dim_Product, Dim_Date) for Power BI.' },
        ],
      },
      decisions: [
        {
          title: 'Two forecasting families',
          body: 'ARIMA models autocorrelation directly, while Prophet handles trend and weekly seasonality with little tuning. Comparing both per category avoids betting on one.',
        },
        {
          title: 'Check the residuals, not just the error',
          body: 'Residual ACF and PACF plots show whether a model left structure on the table, which a single RMSE number can hide.',
        },
      ],
      gallery: [
        {
          src: '/projects/sales-forecasting/abc-xyz.png',
          alt: 'Bar chart of SKU counts per ABC–XYZ segment, with AY the largest segment and AX the smallest.',
          caption: 'SKU counts per ABC–XYZ segment',
        },
      ],
    },
  },

  // ── sem-4-job-portal/Cloud_Final ─────────────────────────────────────────
  {
    slug: 'job-portal',
    status: 'published',
    title: 'Job Portal with Career-Path Prediction',
    tagline:
      'A job board with applications, résumé uploads and sessions, plus a small neural network that suggests career paths from a survey.',
    year: '2025',
    domain: 'Full-stack · Applied ML',
    stack: ['Node.js', 'Express', 'MySQL', 'Flask', 'TensorFlow / Keras', 'HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Express backend with MySQL-backed sessions, bcrypt password hashing and multer file uploads.',
      'Job posting, listings, applications and an applicant view for recruiters.',
      'A Flask microservice serving a Keras classifier trained on career-survey data, with oversampling for class balance.',
    ],
    links: { github: 'https://github.com/Anirudh-SK2808/Cloud_Final' },
    preview: {
      kind: 'pipeline',
      alt: 'Flow: HTML pages call an Express server backed by MySQL; survey answers go to a Flask service that runs a Keras career-path model.',
      stages: [
        { label: 'Web pages', sub: 'HTML · CSS · JS' },
        { label: 'Express', sub: 'auth · jobs · apply' },
        { label: 'MySQL', sub: 'users · sessions' },
        { label: 'Survey', sub: 'career answers' },
        { label: 'Flask', sub: 'model service' },
        { label: 'Keras model', sub: 'career prediction' },
      ],
    },
    detail: {
      overview:
        'An early full-stack project: a job portal where candidates register, build a profile, browse and apply for jobs, and take a career survey. Recruiters post jobs and review applicants.',
      problem: 'Students often don’t know which roles fit their interests and skills. A job board that also suggests a career direction makes the search more focused.',
      solution: [
        'A multi-page HTML/CSS/JS frontend for registration, login, profile, job listings, applications and the survey.',
        'An Express server with MySQL storage, session handling through express-mysql-session, bcrypt hashing and multer for profile-picture uploads.',
        'Survey answers are forwarded to a Flask service that scales the inputs and runs a Keras classifier to predict a career path.',
      ],
      architecture: {
        summary: 'Two services: a Node.js web/API server and a Python model server.',
        points: [
          { label: 'server.js', body: 'Auth, sessions, jobs, applications, applicants and survey routes, and serves the static pages.' },
          { label: 'flask/', body: 'Trains or loads the Keras model and exposes a prediction endpoint to the Node server.' },
        ],
      },
      decisions: [
        {
          title: 'Model behind its own service',
          body: 'Keeping TensorFlow in a separate Python process lets the Node app stay lightweight and lets the model change without touching the web server.',
        },
      ],
    },
  },
]

export const visibleProjects = projects.filter(
  (p) => p.status !== 'draft' || import.meta.env.DEV,
)
