// English word bank. Common answers come first in each list: the easy bot picks from the front, the hard bot from the back.
//   "A|B"        same answer, different spellings (two players who write A and B share the points)
//   exact: true  short codes, so no typo tolerance
//   judged: true no bank check: any answer with the right letter counts until a player rejects it
//   surname      the last name alone is accepted too
// Run `npm test` after editing: it checks letters, duplicates and coverage.
export default {
  lang: { words: `
Ada, Assembly, APL, ActionScript, Apex, AWK, AppleScript, ABAP, ALGOL, Agda, AutoHotkey, AutoIt
BASIC, Bash, Batch, Ballerina, Bicep, Befunge, BCPL, Boo
C, C++, C#, COBOL, Clojure, CoffeeScript, Crystal, CSS, Common Lisp, Cython, Carbon, CUDA, Chapel, Ceylon, Curry
Dart, D, Delphi, Datalog, Dhall, Dylan, Dafny, DAX
Elixir, Erlang, Elm, Emacs Lisp, Eiffel, ECMAScript, Euphoria, Esterel
Fortran, F#, Forth, Factor, FoxPro, Fennel, Futhark, Flix, Fantom
Go|Golang, Groovy, GDScript, Gleam, GLSL, GraphQL, G-code, Gosu, Genie
Haskell, HTML, Haxe, Hack, HCL, HLSL, HolyC, Hy, HyperTalk, Hare
Idris, Io, Icon, Inform, IDL, INTERCAL, Ink
Java, JavaScript|JS, Julia, JSON, JSX, Jython, JScript, J, JRuby, Jsonnet, Janet, JOVIAL
Kotlin, KornShell|Korn Shell|Ksh, K, Koka, Karel
Lua, Lisp, LaTeX, Logo, Less, LabVIEW, Lean, LOLCODE, Lingo, LiveScript, Limbo, Ladder Logic
MATLAB, Markdown, Mojo, ML, Mathematica, Maple, Modula-2, MoonScript, Mercury, Miranda, MUMPS, Move, Modelica
Nim, Nix, NASM, Nushell, Noir, NetRexx, Nemerle, NewLISP
Objective-C, OCaml, Octave, Odin, OpenCL, Oberon, OpenSCAD, Occam, Oz, Opal
Python, PHP, Perl, Pascal, PowerShell, Prolog, PL/SQL, PostScript, Processing, PureScript, Pug, Pony, Pike, Pharo, PL/I, P4
Q#, QBasic|QuickBASIC, Q, QML, Quorum
Ruby, Rust, R, Racket, Raku, ReasonML|Reason, ReScript, Red, Rebol, REXX, RPG, Ring, Roc
Swift, SQL, Scala, Scratch, Shell, Scheme, Solidity, Sass|SCSS, Smalltalk, SAS, Simula, Stata, Standard ML|SML, SystemVerilog, SPARQL, Starlark, SNOBOL, Stan, Squirrel, SuperCollider, SPARK
TypeScript|TS, Tcl, TeX, TOML, T-SQL|Transact-SQL, Turing, Typst, Turbo Pascal, Terra, TLA+, TI-BASIC
UnrealScript, UML, Unison, Ur, UCSD Pascal
Visual Basic|VB, VBA, VBScript, V, Vala, Verilog, VHDL, Vimscript|Vim script, Vyper, Visual FoxPro
WebAssembly|Wasm, Wolfram|Wolfram Language, Whitespace, Wren, WGSL
XML, XSLT, XAML, XQuery, XHTML, Xojo, XPath, Xtend, X10
YAML, Yacc, Yorick, YQL
Zig, Zsh, ZPL, Z80 Assembly` },

  lib: { words: `
Angular, Axios, Astro, Alpine|AlpineJS|Alpine.js, ASP.NET, Ant Design, Apollo, Actix, Akka, aiohttp, Aurelia, Avalonia, A-Frame, Anime.js, Axum
Bootstrap, Babel, Backbone|Backbone.js, Bulma, Beautiful Soup|BeautifulSoup, Blazor, Boost, Babylon.js, Bevy, Bokeh, Bottle, Boto3
Chart.js, Cypress, Celery, Chakra UI|Chakra, CakePHP, Cheerio, CodeIgniter, Cordova, Capacitor, Chai, Cocos2d, Catch2, Commander, Caffe
Django, D3|D3.js, Day.js, Drupal, Dash, Dask, Drizzle, daisyUI, Docusaurus, Dapper, date-fns, Dropwizard, Dojo
Express|Express.js, Electron, Ember|Ember.js, Expo, Entity Framework, Eleventy, Elysia, EJS, Enzyme, esbuild, Echo, Ecto
Flask, FastAPI, Flutter, Fastify, Framer Motion, Foundation, Formik, Fresh, Fiber, Feathers, Flux, Falcon, Flowbite
Gatsby, Gin, GSAP, gRPC, Godot, Ghost, Guava, Gson, Gradio, Grails, GORM, GTK, Guzzle, Gensim
Hibernate, htmx, Handlebars, Hono, Hugo, Headless UI, Hapi, Hadoop, Husky, Highcharts, Howler.js, Hypothesis, HTTPX
Ionic, Immer, Immutable.js|Immutable, Inertia|Inertia.js, i18next, Inferno, Istanbul, IPython
jQuery, Jest, Jinja, JUnit, Jekyll, Jasmine, Jackson, JavaFX, JAX, Jetpack Compose, Jotai, Joi, jsdom, Joomla
Keras, Koa, Knockout|Knockout.js, Knex, Kivy, Ktor, Karma, KaTeX, Konva, Kysely, Koin
Laravel, Lodash, Lit, Leaflet, LangChain, Livewire, Lottie, Luxon, Lombok, LlamaIndex, libGDX, LightGBM, Lexical, libuv
Mocha, Material UI|MUI, Matplotlib, Mongoose, Moment|Moment.js, MobX, Mantine, Meteor, Mockito, MediaPipe, Mithril, Micronaut, Monaco, Marko
Next.js|Next, Nuxt|Nuxt.js, NestJS|Nest, NumPy, Node.js|Node, NextAuth, Nodemon, Nodemailer, NLTK, NUnit, NativeScript, Nunjucks, Numba, NetworkX, Netty
OpenCV, OpenGL, OpenAPI, OpenLayers, OkHttp, ONNX, Optuna, Octokit, oclif
Pandas, PyTorch, Playwright, Prisma, Puppeteer, Phoenix, Preact, Pytest, Pygame, Pydantic, Phaser, Prettier, Passport, Pinia, p5.js, PixiJS|Pixi.js, Pillow, Plotly, Polars, PostCSS, Parcel, Pyramid, PyQt, PrimeNG
Qt, Quasar, Qwik, Quarkus, Quill, QUnit, Qiskit
React, Redux, Rails|Ruby on Rails, React Native, Remix, RxJS, Requests, Rollup, Radix, Recharts, React Query, Ramda, Rocket, Riverpod, Recoil, Retrofit, RSpec, Ray, Razor, Room
Spring|Spring Boot, Svelte, SvelteKit, Solid|SolidJS, Symfony, Selenium, Socket.io, scikit-learn|sklearn, Storybook, Streamlit, SwiftUI, SciPy, SQLAlchemy, shadcn|shadcn/ui, styled-components, Sequelize, spaCy, Seaborn, Scrapy, Sinatra, Spark, Serde, SWR, Stencil, Starlette, Sinon, SDL, Swing, Slim
Tailwind|Tailwind CSS, TensorFlow, Three.js, tRPC, Tauri, TanStack Query, TypeORM, Tokio, Tornado, Transformers, Testing Library, Turbopack, Tkinter, Twig, Thymeleaf, Tone.js, tqdm
Unity, Underscore|Underscore.js, UIKit, Unreal Engine|Unreal, UnoCSS, Uvicorn, urllib, Undici
Vue|Vue.js, Vite, Vitest, Vuetify, Vuex, VitePress, Valtio, Video.js, Vert.x, Vaadin, Vulkan, Victory, Volley, VTK
Webpack, WordPress, WebGL, WPF, WinForms|Windows Forms, Winston, Wagtail, Workbox, WebRTC, Werkzeug, wxWidgets, wgpu, WinUI, web3.js
XGBoost, xUnit, XState, Xamarin, xterm.js
Yii, Yup, Yjs, Yew, yargs, Yeoman, YUI
Zod, Zustand, Zone.js, Zend, ZeroMQ, zlib, ZIO, Zappa` },

  cmd: { exact: true, words: `
apt, alias, awk, apt-get, adduser, aws, ansible, apropos, arp, apk, ab, autoconf, atq, ar
bash, brew, bg, bc, base64, bun, bzip2, bunzip2, basename, blkid, bat, bind
cd, cp, cat, curl, chmod, clear, chown, code, crontab, cut, cal, cargo, cmake, composer, cmp, comm, column, chgrp, cksum, claude, chroot, chsh, certbot
docker, df, du, diff, date, dig, dd, dir, dotnet, deno, dnf, dmesg, dirname, dpkg, del, disown, declare, docker-compose, doas
echo, exit, env, export, emacs, eval, egrep, exec, expr, ed, expand, eslint, ethtool, eject, expect
find, ftp, file, fg, free, fzf, fdisk, fsck, ffmpeg, fish, finger, fold, fmt, fd, false, fuser, fc, flock
git, grep, gcc, gzip, go, gunzip, gh, gdb, gradle, gem, gpg, gcloud, groups, groupadd, getent, getopts
head, history, help, htop, host, hostname, helm, hash, heroku, halt, hexdump, hostnamectl, hwclock
ifconfig, ip, install, id, ipconfig, iptables, info, iotop, iostat, iconv, init, insmod, ifup, ionice
java, jobs, jq, javac, join, jest, journalctl, jar, jupyter, jps, julia, jstack, jmap
kill, kubectl, killall, ksh, keytool, kind, kinit, klist, kubeadm, kustomize, kexec, kotlinc
ls, ln, less, locate, lsof, login, logout, last, lsblk, lscpu, lsusb, lspci, ldd, logger, lsmod, let, look, launchctl, lynx, lastlog
mkdir, mv, man, make, more, mount, mysql, mvn, md5sum, mktemp, mkfs, mail, mongo, mtr, minikube, md5, mysqldump, mdfind, modprobe, mkfifo
npm, node, nano, npx, netstat, nslookup, nc, nmap, nohup, nvm, nginx, ng, nice, nvim, netcat, ncdu, nproc, nl, nvidia-smi, nuget, nmcli
open, openssl, od, ollama, osascript, objdump, openvpn, opkg
ping, pwd, python, pip, ps, passwd, php, perl, pnpm, paste, pkill, psql, printf, printenv, pushd, popd, pgrep, poweroff, podman, pacman, patch, pstree, pbcopy, pbpaste, pr, pv, poetry, pytest, pipx, pulumi, parted
quota, quotacheck, qemu-img, qpdf, qalc
rm, rmdir, reboot, rsync, ruby, read, rustc, rename, rev, route, rg, rails, rake, rustup, readlink, realpath, redis-cli, renice, rpm, rclone, reset, return
sudo, ssh, sort, scp, sed, shutdown, su, sleep, source, stat, screen, systemctl, service, sftp, sh, split, svn, sqlite3, swift, seq, set, snap, strace, sum, strings, ss, shuf, sync, say, stty, sysctl, sha256sum, ssh-keygen, swapon, sar, shift
touch, tar, top, tail, tree, tee, tmux, time, traceroute, terraform, telnet, tr, test, type, tcpdump, tsc, taskkill, timeout, tasklist, tracert, tldr, true, trap, truncate, tty, tput, tac
unzip, uname, uniq, uptime, useradd, umount, unalias, unset, users, ulimit, umask, userdel, usermod, uv, unlink, uuidgen, units
vim, vi, vercel, vite, vagrant, view, vmstat, visudo, virtualenv, valgrind, vault, volta, vlc, vdir
wget, whoami, which, who, wc, watch, where, whereis, w, wait, write, whois, whatis, wall, winget, wsl, webpack, wrangler
xargs, xcodebuild, xxd, xcode-select, xdg-open, xz, xclip, xrandr, xterm, xhost, xinit, xmllint
yarn, yes, yum, yt-dlp, youtube-dl, yay, yq
zip, zsh, zcat, zgrep, zless, zfs, zoxide, zypper, zmore, zdiff, zipinfo, zpool` },

  company: { words: `
Apple, Amazon, Adobe, Airbnb, AMD, Alphabet, Anthropic, Atlassian, Asus, Acer, Alibaba, Arm, Autodesk, Asana, Akamai, ASML, Airtable, Algolia, Automattic, Activision, Accenture
Booking.com|Booking, BlackBerry, Broadcom, ByteDance, Blizzard, Baidu, Box, Binance, Basecamp, Block, Bethesda, Brave, Bolt, BenQ, Buffer, Brother
Cisco, Canva, Cloudflare, Coinbase, Canon, Canonical, CrowdStrike, Check Point, CyberArk, Cursor, Citrix, Coursera, Cohere, CircleCI, Capcom, Confluent, Cerebras, Cognizant, Capgemini
Dell, Dropbox, Discord, DigitalOcean, Datadog, Databricks, Docker, Duolingo, DeepMind, DuckDuckGo, DoorDash, DeepSeek, DeepL, DocuSign, Deezer, DJI, D-Link, Disqus
eBay, Epic Games, EA|Electronic Arts, Etsy, Ericsson, Evernote, Epson, ElevenLabs, Expedia, Elastic, Eventbrite, Equinix, eToro, EPAM, Envato
Facebook, Figma, Fiverr, Foxconn, Fujitsu, Fitbit, Flickr, Framer, Fastly, Fortinet, F5, Freshworks, Flipkart, Foursquare, Fairchild Semiconductor
Google, GitHub, GitLab, GoDaddy, Garmin, GoPro, Grammarly, Grafana|Grafana Labs, Groq, Gigabyte, Groupon, Glassdoor, GlobalFoundries, Gusto, Grab, GOG, Genesys
HP|Hewlett-Packard|Hewlett Packard, Huawei, Hugging Face, HubSpot, Heroku, HTC, Hulu, Hitachi, HashiCorp, Honeywell, HackerRank, HackerOne, Hootsuite, Hotjar, HeyGen, Hasura
IBM, Intel, Instagram, Intuit, Indeed, Infosys, Instacart, Intercom, id Software, Infineon, iRobot, ironSource, Imperva, IONOS
JetBrains, Juniper|Juniper Networks, JFrog, Jabra, JD.com, Jio, Jasper, JVC, Jumia, Jawbone, Just Eat
Kickstarter, Kodak, Kaspersky, Khan Academy, Konami, Kingston, Klarna, Kaggle, Kakao, Kayak, Kaltura, Klaviyo, Kyocera, KLA
LinkedIn, Lenovo, LG, Logitech, Lyft, Linear, Lemonade, Lovable, LastPass, Lightricks, Linode, LINE, LaunchDarkly, Lucid, Lattice, Looker, Lucent
Microsoft, Meta, Mozilla, Motorola, MongoDB, Monday.com|Monday, Mistral|Mistral AI, Miro, Mobileye, Medium, Midjourney, Micron, Mojang, MSI, McAfee, Mailchimp, MediaTek, Marvell, Moovit, Mapbox, Mellanox
Netflix, Nvidia, Nintendo, Nokia, Notion, Netlify, Niantic, NordVPN, Netscape, NetApp, New Relic, NEC, NXP, NICE, Neuralink, Nutanix, Naughty Dog, Namecheap, Neon
Oracle, OpenAI, Opera, Okta, OnePlus, Oculus, Oppo, Obsidian, Outbrain, OVH|OVHcloud, Orca Security, Opendoor, Olympus, Otter
PayPal, Pinterest, Palantir, Postman, Patreon, Perplexity, Pixar, Panasonic, Philips, Plaid, Proton, Payoneer, Palo Alto Networks|Palo Alto, Peloton, PagerDuty, PlanetScale, Playtika, Pure Storage, Pandora
Qualcomm, Quora, Quizlet, Qlik, Qualtrics, QNAP, Quanta|Quanta Computer, Qualys, Quantinuum
Reddit, Red Hat, Roblox, Riot Games, Razer, Raspberry Pi, Replit, Roku, Ring, Rockstar Games|Rockstar, Robinhood, Revolut, Render, Rackspace, Railway, Rakuten, Runway, RSA, Ripple, Retool, Rapid7, Ricoh, Rivian, RingCentral
Samsung, Sony, Spotify, Slack, Salesforce, Shopify, Stripe, SpaceX, SAP, Snapchat|Snap, Stack Overflow, Supabase, Skype, Square, Sentry, Sega, Snowflake, SoundCloud, Seagate, SanDisk, Squarespace, Siemens, Sun Microsystems, Sonos, Substack, Synology, Splunk, ServiceNow, SentinelOne, Snyk, SolarEdge, SoftBank, Symantec, SolarWinds, SurveyMonkey, Shutterstock
Tesla, Twitter, TikTok, Twitch, Trello, Telegram, Tumblr, Twilio, Tencent, Toshiba, TSMC, Texas Instruments, Taboola, TP-Link, TeamViewer, Tripadvisor, Typeform, TomTom, Tableau, Toast, Take-Two, Trend Micro, Teradata, Thales
Uber, Unity, Ubisoft, Udemy, Upwork, Udacity, Unsplash, Ubiquiti, UiPath, Unisys, Upstash, Upstart
Vercel, Valve, Visa, VMware, Vimeo, Viber, Verizon, Vodafone, Vivo, Vonage, Vultr, Verisign, Veeam, ViewSonic, Varonis, Veritas
WhatsApp, Wix, Waze, WordPress, Wikipedia|Wikimedia, WeWork, Waymo, Webflow, Western Digital, Wiz, WeTransfer, Workday, Wacom, Windsurf, Wipro, Weights & Biases, Wayfair, Wistia
Xerox, Xiaomi, X, Xbox, xAI, Xero, Xilinx, Xing, XPeng, Xfinity
Yahoo, YouTube, Yelp, Yandex, Y Combinator, Yammer, Yubico, Yotpo
Zoom, Zapier, Zendesk, Zillow, Zynga, Zoho, ZTE, Zalando, Zscaler, ZoomInfo, Zotac, Zyxel, Zebra` },

  cs: { words: `
Algorithm, Array, API, Abstraction, Async|Asynchrony|Asynchronous, Argument, Artificial intelligence|AI, Authentication, Authorization, Assertion, Abstract class, Atomicity, AVL tree, Abstract syntax tree|AST, A* search|A star, Adjacency matrix, Adapter pattern|Adapter, Automaton
Bug, Binary search, Boolean, Bit, Byte, Binary tree, Big O|Big O notation, Binary, Buffer, Bubble sort, Backtracking, Breadth-first search|BFS, Buffer overflow, Bytecode, Blockchain, B-tree, Branch prediction, Bitmask, Bitwise operator|Bitwise, Backpropagation, Builder pattern|Builder, Bloom filter, Byzantine fault, Bucket sort
Class, Compiler, Cache, Closure, Callback, Constructor, Constant, Concurrency, Cryptography, Cloud computing|Cloud, Complexity, Concatenation, Coroutine, Cursor, Currying, Composition, Context switch, Checksum, Clustering, CAP theorem, Containerization|Container, Critical section, Circular buffer, Consensus, Cyclomatic complexity, Continuation, Covariance
Database, Debugging, Data structure, Dictionary, Data type, Deadlock, Dependency injection, Dynamic programming, Design pattern, Decorator, DNS, Depth-first search|DFS, Dijkstra's algorithm|Dijkstra, Duck typing, Divide and conquer, Distributed system, Dynamic typing, Deserialization, Destructor, Deque, Directed graph, Declarative programming, Diffie-Hellman, Determinism
Encryption, Exception, Encapsulation, Event loop, Enum|Enumeration, Edge case, Expression, Encoding, Embedding, Escape character, Endianness, Entropy, Emulator, Epoch, Eventual consistency, Event sourcing, Edge computing, Eager loading, Elliptic curve, Exponential time
Function, For loop, Float|Floating point, Firewall, Framework, Fibonacci, Functional programming, Foreign key, Factorial, Flag, File system, Fork, Feature flag, Finite state machine, Factory pattern|Factory, FIFO, Fuzzing, First-class function, Full-text search, Future, Fold, Flip-flop, Fibonacci heap
Graph, Garbage collection|Garbage collector, Generics|Generic, Global variable, Generator, Getter, GPU, Greedy algorithm, GraphQL, Grammar, Goto, Gateway, Guard clause, Gradient descent, Genetic algorithm, God object, Gray code, Gossip protocol, Geohash
Hash table|Hash map|HashMap, Hash|Hashing, Heap, HTTP, Hexadecimal|Hex, Header, Hook, Hoisting, Handler, Higher-order function, Heuristic, Halting problem, Heapsort|Heap sort, Hot reload, Huffman coding, Hypervisor, Hash collision, Hamming distance, Handshake, Hyperparameter, Hamiltonian path
Inheritance, Integer, Interface, Index, Iterator, Iteration, If statement, Infinite loop, Instance, Interpreter, Immutability|Immutable, IP address, Idempotence|Idempotency|Idempotent, Insertion sort, Integer overflow, Invariant, Inversion of control, Interrupt, Injection, Inode, Instruction set, Information theory, Inline function, Indirection
JSON, Join, JWT, JIT|JIT compilation|Just-in-time compilation, JVM|Java virtual machine, Jump table, Jitter, Job queue|Job scheduling, Jump search, Journaling, Jagged array
Key, Keyword, Kernel, Key-value store, K-means, Knapsack problem|Knapsack, K-nearest neighbors|KNN, Kruskal's algorithm|Kruskal, Kanban, K-d tree, Karnaugh map, Kolmogorov complexity, Knuth-Morris-Pratt|KMP
Loop, Library, Linked list, Lambda|Lambda calculus, Load balancer|Load balancing, Latency, Linter, Lock, Linear search, Lazy loading|Lazy evaluation, Literal, LIFO, Logic gate, Lexer, LRU cache, Livelock, Lexical scope, Linear regression, Levenshtein distance, Logarithmic time, Leader election, Locality of reference, Leaky abstraction
Method, Map, Machine learning, Memory leak, Module, Microservice|Microservices, Matrix, Middleware, Merge sort, Mutex, Multithreading, Memoization, MVC|Model-view-controller, Message queue, Mock|Mocking, Monad, Modulo, Monolith, Magic number, Machine code, Metaprogramming, MapReduce, Memory management, Mutability, Minimax, Merkle tree, Message passing, Monte Carlo method, Minimum spanning tree, Multiplexing
Null, Namespace, Node, Neural network, Network, Null pointer, Nested loop, NaN, NoSQL, Normalization, NP-complete|NP-completeness, Natural language processing|NLP, Newline, Nonce, Nibble, N+1 query problem|N+1, NAND gate, N-queens|N-queens problem, N-gram, Non-blocking I/O
Object, Object-oriented programming|OOP, Operator, Operating system, Open source, Overloading, Overriding, Overflow, Optimization, ORM, OAuth, Off-by-one error, Observer pattern|Observer, Octal, Opcode, Operand, Observability, Object storage, Open-closed principle, Operator overloading, Orthogonality, Optimistic locking, Ordered set
Pointer, Polymorphism, Parameter, Promise, Parser|Parsing, Process, Protocol, Proxy, Primary key, Pipeline, Pagination, Pseudocode, Property, Prototype, Primitive, Priority queue, Pure function, Pair programming, Packet, Parallelism, Persistence, Pattern matching, Private method, P vs NP, PageRank, Paging, Public-key cryptography, Publish-subscribe|Pub/sub, Permutation, Procedure, Preprocessor, Prefix tree, Prefix sum, Paxos, Parity bit, Pigeonhole principle, Prim's algorithm
Queue, Query, Quicksort|Quick sort, Quantum computing, Qubit, Quadtree, Quine, Quadratic time, Quantization, Quorum, Query optimizer|Query plan, Quickselect
Recursion, Regex|Regular expression, REST, Refactoring, Runtime, Race condition, RAM, Reference, Routing, Rendering, Rollback, Relational database, Return value, Reflection, Rate limiting, Register, Reverse proxy, Replication, Red-black tree, Ray tracing|Raytracing, Reinforcement learning, Round-robin|Round robin, Radix sort, Root, RSA, Raft, Rainbow table, Referential transparency, Rope
String, Stack, Scope, Set, Syntax, Sorting, Stack overflow, SQL injection, Singleton, Serialization, State, Server, Socket, Static typing, State machine, Schema, Sharding, Semaphore, Struct, Switch statement, Segmentation fault|Segfault, Scheduler|Scheduling, Side effect, Stream, Subnet, Sandbox, Salt, Symbol table, Selection sort, Shortest path, Sliding window, Spinlock, System call, Software engineering, SOLID, Supervised learning, Subroutine, Semantics, Skip list, Suffix tree, Stable sort, Starvation, Strategy pattern, Space complexity, Sparse matrix, Shell sort
Thread, Tree, Token, Type system, Template, Tuple, TCP, Time complexity, Transaction, Technical debt, Turing machine, Type safety, Ternary operator, Timeout, Test-driven development|TDD, Trigger, Testing, Type inference, Trie, Throttling, Throughput, Tokenizer|Tokenization, Thread pool, Transformer, Thread safety, Transistor, Trait, Truthy, Truth table, Traversal, Tail recursion, Topological sort, Two's complement, Turing complete|Turing completeness, Traveling salesman problem|Traveling salesman, Two pointers, Tabulation, Timsort|Tim sort
Undefined, Unit test|Unit testing, URL, Unicode, UTF-8, UUID, User interface|UI, UDP, Undefined behavior, Use case, Uptime, Unsigned integer, Union, Unsupervised learning, Unary operator, Underflow, Unreachable code, User space, Union-find, Undirected graph, Upcasting, Unification, Undecidability|Undecidable problem
Variable, Virtual machine|VM, Version control, Vector, Value, Validation, Virtual memory, Void, Virtualization, View, VPN, Virtual DOM, Volatile, Vertex, Vertical scaling, Von Neumann architecture, Virtual function, Variable shadowing, Visitor pattern|Visitor, Variadic function, Vtable, Vectorization, Vigenere cipher, Voronoi diagram
While loop, WebSocket, Webhook, Web server, Wrapper, Wildcard, Whitespace, Widget, Worker|Worker thread, Waterfall|Waterfall model, Web crawler, Whitelist, WebAssembly, Weighted graph, Worst case, Word embedding, Weak reference, Write-ahead log, Write lock, Write-through cache
XML, XOR, XSS, x86, XPath, XSRF, XOR linked list
Yield, YAML, YAGNI, Y2K|Year 2000 problem, Y combinator, Yacc, Yoda conditions, Young generation
Zero-day, Z-index, Zip, Zero-based indexing, Zero trust, Zero-knowledge proof, Zombie process, Zero-copy, Z-buffer, Z-order curve, Zipf's law` },

  acronym: { exact: true, words: `
API, AWS, AI, ASCII, AJAX, ARM, ACID, AES, AST, AR, ANSI, AGI, ALU, ACL, ARIA, ADB, APK, AOT, ARP, AMQP, ACK, ASP, AVIF
BIOS, BFS, BSD, BSON, BGP, BLOB, BST, BDD, BSOD, BLE, BYOD, BI, BOM, BTC, BCD, BASE
CSS, CPU, CLI, CORS, CDN, CRUD, CI, CD, CSV, CMS, CSRF, CRM, CAPTCHA, CVE, CTO, CUDA, CMYK, CIDR, CGI, CTF, CAD, CRC, CSP, CQRS, CNAME, COM, CAP, CTE
DNS, DOM, DRY, DDoS, DLL, DHCP, DOS, DVD, DRM, DSL, DFS, DBMS, DDD, DMZ, DTO, DBA, DPI, DAG, DES, DMA, DAO, DRAM, DKIM, DMARC, DDL, DSA
EOF, EOL, ETL, ETA, EC2, EPUB, ELF, ECMA, EXIF, ESM, EULA, ERP, ERD, ECC, EEPROM, EKS, ECS, EJB, EDR
FTP, FAQ, FPS, FIFO, FYI, FOSS, FAANG, FPGA, FAT, FSM, FP, FQDN, FFT, FLOPS, FIDO, FUD, FCP
GUI, GPU, GIF, GNU, GPS, GPT, GCC, GCP, GB, GDPR, GPL, gRPC, GC, GET, GUID, GSM, GMT, GAN, GIS, GTM
HTML, HTTP, HTTPS, HDMI, HDD, HDR, HMAC, HSL, HSTS, HMR, HPC, HCI, HA, HLS, HID, HEIC
IDE, IP, IoT, IT, ISP, iOS, IAM, IO|I/O, IMAP, IRC, IRL, ISO, IIFE, IIS, IEEE, IaC, IETF, ICMP, IPC, IDOR, ISA, IRQ, ICANN, IMEI, IDS, IPO, ISR
JSON, JS, JWT, JPEG, JVM, JPG, JDK, JSX, JIT, JRE, JAR, JDBC, JPA, JSP, JNI, JCL
KISS, KB, KPI, K8s, KVM, KDE, KMS, KNN, KYC, KMP, KDF, Kbps
LAN, LLM, LED, LCD, LTS, LIFO, LRU, LDAP, LTE, LGTM, LAMP, LSP, LINQ, LFS, LSTM, LOC, LCP, LVM, LXC, LUKS, LIDAR
MVP, MVC, MIT, MAC, MFA, ML, MCP, MIDI, MB, MDN, MIME, MQTT, MITM, MPEG, MERN, MVVM, MR, MX, MBR, MTU, MIPS, MDM, MAU, MEAN, MMU, MTBF
NPM, NFT, NLP, NFC, NASA, NaN, NAT, NAS, NDA, NTP, NVMe, NTFS, NFS, NSA, NP, NIC, NAND, NIST, NVM, NMI, NLB, NOC
OS, OOP, ORM, OAuth, OTP, OCR, OKR, OSS, OLED, OSI, OEM, OOM, OIDC, OWASP, OLAP, OLTP, OTA, OCI, ODBC, OSPF, OG
PDF, PNG, PR, PC, PHP, PWA, PM, PaaS, POC, POSIX, PID, PII, PKI, PGP, PCI, POP3|POP, PUT, PSU, PEP, PCB, P2P, PEM, POJO, PDO, PLC, PPTP
QA, QR, QoS, QUIC, QPS, QC, QED, QEMU, QLED, QML
RAM, REST, ROM, RGB, RPC, RSS, RAG, RSA, RTFM, RAID, REPL, RFC, RBAC, ROI, RTL, RISC, RCE, RDP, RPS, RDS, RNG, RTT, RC, RPA, RSVP, RNN, RDBMS, RTOS, RTMP
SQL, SSH, SSL, SDK, SEO, SaaS, SSD, SVG, SPA, SMS, SSO, SSR, SOLID, SOAP, SMTP, SIM, SHA, SLA, SRE, SFTP, SSG, SCSS, SAML, SOC, SWE, SLO, SVN, SPF, SIMD, SDLC, SIEM, SNMP, SOA, SRAM, SWOT, SKU, SCM, STUN, SEM, SDN
TCP, TLS, TDD, TTL, TS, TLD, TTY, TXT, TPU, TBD, TOML, TUI, TPM, TTS, TOR, TFA, TCO, TPS, TTFB, TOTP, TIFF, TLB, TURN, TFTP
URL, UI, UX, USB, UDP, UUID, UTC, URI, UTF, UML, UPS, UEFI, UAT, UID, UHD, UGC, URN, UAC, UART, UDF, UWP, ULID
VPN, VM, VR, VPS, VPC, VoIP, VGA, VRAM, VIP, VLAN, VNC, VB, VBA, VDI, VHS, VC, VCS, VHDL, VFS, VLSI
WWW, WiFi, WAN, W3C, WIP, WYSIWYG, WASM, WSL, WFH, WCAG, WLAN, WebRTC, WPA, WAF, WAR, WEP, WSGI, WPF, WSDL, WAL, WORA, WMI
XML, XSS, XOR, XP, XHR, XSLT, XMPP, XSD, XAML, XXE, XDR
YAML, YAGNI, YOLO, YTD, YMMV, YoY, YUV
ZIP, ZFS, ZSH, ZK, ZKP, ZWJ, ZTNA, ZPL` },

  ext: { exact: true, dot: true, words: `
.avi, .apk, .app, .asm, .ai, .aac, .asp, .aspx, .astro, .avif, .awk
.bat, .bmp, .bin, .bak, .bash, .blend, .bz2, .bib, .bson
.css, .c, .cpp, .cs, .csv, .cfg, .conf, .class, .cc, .crt, .cer, .cab, .clj, .coffee, .csproj, .cmake, .cue
.doc, .docx, .dll, .db, .dmg, .dart, .dat, .deb, .dwg, .diff, .dmp, .djvu, .desktop, .dng
.exe, .env, .epub, .eml, .ejs, .ex, .exs, .erl, .elm, .eps, .el, .ear
.flv, .flac, .fig, .fla, .fbx, .fs, .feature, .fish, .f90, .fnt
.gif, .go, .gz, .git, .gitignore, .gradle, .gql, .graphql, .glb, .gltf, .groovy, .gd, .gpx, .geojson, .gem, .gpg
.html, .h, .hpp, .htm, .hs, .heic, .hbs, .hex, .htaccess, .hcl, .har, .hdr, .hlsl
.ico, .ini, .iso, .ipynb, .img, .ics, .ipa, .ino, .icns, .iml, .inf, .info, .idx, .inc
.js, .json, .jpg, .jpeg, .java, .jsx, .jar, .jsp, .jl, .jsonl, .json5, .jfif, .jks, .jinja
.kt, .key, .kts, .kml, .ksh, .kmz, .keystore, .kdbx, .ko
.log, .lua, .less, .lock, .lnk, .lib, .lisp, .ly, .ld, .lhs
.md, .mp3, .mp4, .mov, .mkv, .mjs, .mdx, .m, .mid, .mpeg, .mpg, .msi, .map, .m4a, .mobi, .m3u8, .ml, .mdb, .m4v, .mat, .mm, .mo
.nfo, .nim, .numbers, .npy, .nes, .nix, .nupkg, .njk, .ndjson, .nib, .nuspec
.odt, .ogg, .otf, .obj, .o, .ovpn, .out, .ods, .odp, .org, .onnx, .ova, .opus, .odin
.py, .pdf, .png, .php, .ppt, .pptx, .psd, .ps1, .pem, .pl, .pub, .pkg, .plist, .prisma, .pug, .pyc, .proto, .pkl, .properties, .patch, .parquet, .pcap, .pas, .pid, .po, .ps, .pst, .pbix, .pfx
.qt, .qml, .qcow2, .qif, .qbw, .qfx
.rb, .rs, .rar, .rtf, .r, .raw, .reg, .rpm, .rst, .rss, .rmd, .rdp, .resx, .rc, .res
.sql, .sh, .svg, .swift, .scss, .sass, .srt, .swf, .svelte, .scala, .sln, .sqlite, .so, .sol, .sys, .stl, .sketch, .styl, .sig, .step, .swp
.txt, .ts, .tsx, .tar, .ttf, .toml, .tmp, .torrent, .tiff, .tex, .tf, .tgz, .tif, .tsv, .twig, .tfstate, .tcl, .tpl, .tga
.url, .unity, .usdz, .uasset, .usd, .ui, .ufo
.vue, .vbs, .vb, .vcf, .vtt, .vim, .vsix, .vhd, .vmdk, .vdi, .v, .vob, .vsd, .vcxproj
.wav, .webp, .webm, .wasm, .woff, .woff2, .wmv, .wma, .war, .webmanifest, .whl, .wad, .wps
.xml, .xls, .xlsx, .xhtml, .xcodeproj, .xaml, .xsl, .xsd, .xz, .xslt, .xib, .xcf, .xlsm, .xps
.yml, .yaml, .yarnrc, .yang, .yuv
.zip, .zsh, .zig, .z, .zst, .zshrc, .zipx` },

  tool: { words: `
Android Studio, AWS, Azure, Ansible, Airflow, Apache, Atom, Airtable, Asana, Azure DevOps, Adobe XD, Arduino IDE, ArgoCD, Artifactory, Appium, AppVeyor, Amplitude
Bitbucket, Blender, Bun, Bazel, BigQuery, Burp Suite, BrowserStack, Buildkite, Bugsnag, Brackets, BBEdit, Bruno
Claude Code, Cursor, Copilot, ChatGPT, Claude, Chrome DevTools, CircleCI, CodePen, CodeSandbox, Confluence, CMake, Cypress, Codex, Cassandra, ClickUp, Cloudflare, Composer, CLion, Cron, Cline, ClickHouse, CouchDB, Chef, Consul, CloudWatch, Cygwin, Charles Proxy
Docker, Docker Compose, Datadog, DBeaver, DataGrip, Dependabot, DigitalOcean, DynamoDB, Deno, Discord, Dreamweaver, DuckDB, Doxygen, Devin, Dynatrace
Eclipse, Emacs, ESLint, Elasticsearch, Excalidraw, Expo, Envoy, etcd, ELK stack|ELK, esbuild
Figma, Firebase, FileZilla, Firefox DevTools, Framer, FFmpeg, Fiddler, Fastlane, Fly.io, Fork, Flyway, Fluentd, Flatpak, FluxCD
Git, GitHub, GitLab, GitHub Actions, Gradle, Grafana, GitHub Copilot, Gulp, Grunt, GitKraken, GoLand, Google Colab, Gemini, GIMP, Git Bash, Gitpod, Ghostty, GDB, Ghidra, Gatling, Gerrit
Homebrew, Heroku, Helm, Hugging Face, Husky, Hadoop, Hotjar, Hasura, HAProxy, HTTPie, Hoppscotch, Hyper, Harbor, Honeycomb
IntelliJ IDEA|IntelliJ, Insomnia, iTerm2|iTerm, InVision, Illustrator, Inkscape, IDLE, InfluxDB, Istio, ImageMagick, IDA Pro|IDA, Instruments, IPython
Jira, Jenkins, Jupyter|Jupyter Notebook, Jest, JSFiddle, JMeter, Jaeger, JShell, JProfiler, JSHint, JFrog
Kubernetes, Kafka, Kibana, Kali Linux, Kong, Keycloak, K9s, k6, Karma, Kitty, KeePass, Kate, Kdiff3
Linux, Linear, Lighthouse, Looker, LaunchDarkly, Lerna, LM Studio, Let's Encrypt, Loom, Lovable, Lucidchart, LastPass, Logstash, Loki, LLDB, LocalStack, Locust, Lens
MySQL, MongoDB, Maven, Miro, Make, MariaDB, MATLAB, MySQL Workbench, Memcached, Mermaid, Midjourney, Mercurial, Mixpanel, Metabase, Minikube, MAMP, Mailgun, Mattermost, Meld, Magit
npm, Notion, Netlify, Notepad++, Nginx, Neovim, NetBeans, Node.js, Nano, NuGet, Neo4j, ngrok, Nx, n8n, Nmap, New Relic, Neon, nvm, Nagios, Nomad, Nexus
Obsidian, Oh My Zsh, Oracle, Ollama, OBS, OpenShift, OpenSSL, Okta, OpenTelemetry, OrbStack, Octopus Deploy, Opsgenie, OWASP ZAP, Outline
Postman, PyCharm, PostgreSQL|Postgres, PhpStorm, Photoshop, Prettier, Playwright, PowerShell, Prometheus, phpMyAdmin, pnpm, Puppet, PuTTY, pip, PagerDuty, Parallels, Podman, Power BI, pgAdmin, Poetry, Pulumi, Parcel, PostHog, Pinecone, Packer, PlanetScale, Perforce, Proxyman
Qt Creator, QEMU, Qdrant, Quarto, QuestDB, Quay, Quokka.js|Quokka
Redis, Replit, RabbitMQ, Render, Rider, RStudio, Raycast, Railway, RubyMine, Regex101, Rollup, Retool, Renovate, Rancher, RustRover, Redshift, Rollbar, Ruff, rsync, Redmine, Robot Framework, RegExr, Resend
Slack, Sublime Text|Sublime, Stack Overflow, SQLite, Supabase, Swagger, Sentry, Selenium, SonarQube, Storybook, Sketch, Sourcetree, StackBlitz, SQL Server, Snowflake, Splunk, Snyk, Stripe, Spyder, Subversion|SVN, Spark, SoapUI, Sourcegraph, Solr, Spinnaker, SaltStack, ShellCheck, ScyllaDB
Terraform, Trello, Terminal, tmux, Travis CI|Travis, TablePlus, Tomcat, TeamCity, Tailscale, Tableau, Tower, Tabnine, Twilio, Termius, TextMate, Turborepo, TortoiseGit, Testcontainers, Traefik, Trivy
Unity, Ubuntu, Unreal Engine|Unreal, Upstash, UptimeRobot|Uptime Robot, UiPath, uv, UltraEdit, Unleash, Uptime Kuma
Visual Studio Code|VS Code|VSCode, Vim, Visual Studio, Vercel, Vite, VirtualBox, VMware, Vagrant, v0, Vitest, Vault, VSCodium, Valgrind, Volta, Velero
WebStorm, WordPress, Webpack, Wireshark, WSL, Windsurf, Warp, Webflow, Windows Terminal, WinSCP, WAMP, WakaTime, WinMerge, WireGuard, WezTerm, WebdriverIO, Wrangler, Weaviate
Xcode, XAMPP, xterm, Xdebug, Xen, X-Ray, XcodeGen
Yarn, YouTrack, Yeoman, Yum, YugabyteDB|Yugabyte, Yakuake
Zsh, Zed, Zapier, Zoom, Zeplin, Zendesk, Zabbix, ZooKeeper, Zotero, Zipkin, Zellij, Zuul` },

  keyword: { exact: true, words: `
async, await, and, abstract, as, assert, any, all, append, alert, abs, apply, auto, at, arguments, array_map, atoi, alignof
break, boolean, bool, byte, begin, bind, by, bin, bytes, breakpoint, base
class, const, continue, case, catch, char, console.log, constructor, concat, count, cast, constexpr, clearTimeout, commit, ceil, calloc, cin, cout, chr, const_cast
def, default, do, delete, double, del, defer, debugger, drop, document, distinct, dict, dir, delegate, declare, defined, decltype
else, enum, export, extends, elif, except, eval, echo, event, end, each, every, elseif, extern, enumerate, exit, exec, explicit
for, function, false, float, finally, from, final, fn, func, foreach, filter, fetch, format, find, friend, flat, flatMap, fold, freeze, fallthrough, frozenset, fopen, free
global, get, goto, go, getElementById, group by, grant, guard, getattr, globals, globalThis, gets, getline
having, hash, hasOwnProperty, hasattr, help, hex
if, int, import, in, interface, is, input, include, instanceof, implements, insert, into, inline, isNaN, includes, indexOf, isset, isinstance, internal, impl, init, iter, id, inner join, iota
join, JSON.parse, JSON.stringify
key, keys, keyof, kwargs, keySet
let, long, lambda, len, loop, list, length, limit, like, log, left join, local, lock, lazy, lateinit
map, main, match, mut, module, max, min, malloc, Math.random, Math.floor, merge, make, mod, move, method, memcpy, mutable
new, null, not, None, nil, namespace, next, number, NaN, never, native, now, nullptr, nonlocal, noexcept, nullable
or, object, of, override, operator, open, out, order by, on, offset, ord, outer join, offsetof
print, public, private, package, protected, pass, push, println, printf, pop, parseInt, parseFloat, Promise.all, prompt, pub, prototype, params, property, protocol, panic, pow, primary key, partial
querySelector, querySelectorAll, quit, qsort, queueMicrotask
return, range, require, raise, readonly, reduce, replace, repeat, reverse, round, read, record, rescue, register, reject, resolve, repr, ref, rollback, revoke, rand, realloc, reversed, redo, requestAnimationFrame, reinterpret_cast
static, switch, string, struct, super, self, select, short, set, setTimeout, sort, slice, str, split, sum, sizeof, some, splice, setInterval, shift, signed, sorted, synchronized, sealed, scanf, sleep, substring, symbol, strlen, satisfies, sprintf, suspend, setattr, static_cast, strcpy
true, try, this, throw, type, typeof, then, throws, template, test, toString, table, trim, tuple, trait, toUpperCase, toLowerCase, typedef, trigger, transaction, truncate, transient, typename
undefined, using, union, update, unsigned, use, until, unless, unique, unsafe, useState, useEffect, unknown, unset, unshift, upper, use strict, unwrap, unowned
var, void, virtual, val, volatile, values, varchar, view, vector, valueOf, vars
while, with, where, when, write, window, weak, wait, WeakMap, wchar_t, writeln, wstring
xor, xrange
yield, yield from
zip, zfill` },

  person: { surname: true, words: `
Ada Lovelace, Alan Turing, Alan Kay, Aaron Swartz, Anders Hejlsberg, Andrew Ng, Andrej Karpathy, Adi Shamir, Andrew Tanenbaum, Alonzo Church, Andy Grove, Alexis Ohanian, Addy Osmani, Allen Newell
Bill Gates, Bjarne Stroustrup, Brian Kernighan, Brendan Eich, Barbara Liskov, Bill Joy, Bram Moolenaar, Blaise Pascal, Bruce Schneier, Bob Kahn, Brian Acton, Butler Lampson
Claude Shannon, Charles Babbage, Chris Lattner, Craig Federighi, Craig Newmark, Cynthia Dwork, Chad Hurley, Chris Wanstrath, Clifford Stoll, Carol Shaw
Dennis Ritchie, Donald Knuth, Demis Hassabis, Dario Amodei, Dan Abramov, David Heinemeier Hansson|DHH, Douglas Engelbart, Daniela Amodei, Douglas Crockford, Daniel Stenberg, Daphne Koller, Dorothy Vaughan, Dave Cutler, Dan Bricklin, Diane Greene
Elon Musk, Edsger Dijkstra, Evan You, Eric Schmidt, Edgar Codd, Evan Spiegel, Eric Raymond, Erich Gamma, Evan Williams, Eben Upton
Fei-Fei Li, Fred Brooks, Fabrice Bellard, Frances Allen, Federico Faggin, Frank Rosenblatt
Guido van Rossum, Grace Hopper, Geoffrey Hinton, George Boole, Gordon Moore, Gabe Newell, Guillermo Rauch, Greg Brockman, Graydon Hoare, George Hotz, Gary Kildall, Gene Amdahl, Gavin Wood, Gwynne Shotwell, Gottfried Leibniz
Hedy Lamarr, Herman Hollerith, Howard Aiken, Hal Finney, Hal Abelson, Herbert Simon
Ilya Sutskever, Ian Goodfellow, Ivan Sutherland, Ian Murdock, Ian Hickson
Jeff Bezos, James Gosling, Jensen Huang, Jack Dorsey, John von Neumann, John Carmack, John McCarthy, Jony Ive, Jack Ma, Jimmy Wales, Jeff Dean, Joan Clarke, John Backus, Jan Koum, John Resig, Joel Spolsky, Jordan Walke, Jeff Atwood, Judea Pearl, Joe Armstrong, Jon Postel, Jean Sammet, Jean Bartik, John Mauchly, John Hopcroft
Ken Thompson, Katherine Johnson, Kevin Mitnick, Kent Beck, Kurt Gödel, Konrad Zuse, Kevin Systrom, Kelsey Hightower, Karen Sparck Jones, Kathleen Booth
Linus Torvalds, Larry Page, Larry Ellison, Lisa Su, Larry Wall, Leslie Lamport, Lex Fridman, Linus Sebastian, Luis von Ahn, Leonard Kleinrock, Lynn Conway, Leonard Adleman, Lou Montulli
Mark Zuckerberg, Margaret Hamilton, Marissa Mayer, Martin Fowler, Marc Andreessen, Marvin Minsky, Michael Dell, Matt Mullenweg, Mitchell Hashimoto, Mitchell Baker, Martin Odersky, Mustafa Suleyman, Mike Krieger, Michael Stonebraker, Martin Hellman, Mary Kenneth Keller
Nikola Tesla, Niklaus Wirth, Nolan Bushnell, Nat Friedman, Noam Shazeer, Nick Szabo, Niklas Zennström, Noam Nisan
Ole-Johan Dahl, Oren Etzioni
Paul Graham, Paul Allen, Peter Thiel, Pavel Durov, Peter Norvig, Patrick Collison, Palmer Luckey, Phil Zimmermann, Pieter Levels, Paul Buchheit, Phil Katz, Peter Shor, Paul Baran, Philip Wadler
Richard Stallman, Ryan Dahl, Rasmus Lerdorf, Ray Kurzweil, Reid Hoffman, Reed Hastings, Robert C. Martin|Robert Martin, Rich Harris, Radia Perlman, Rob Pike, Rich Hickey, Ray Tomlinson, Ron Rivest, Robert Noyce, Robert Tarjan, Richard Hamming, Ralph Baer, Roberta Williams, Robin Milner, Rosalind Picard, Richard Karp
Steve Jobs, Steve Wozniak, Sam Altman, Sundar Pichai, Satya Nadella, Sergey Brin, Satoshi Nakamoto, Steve Ballmer, Sheryl Sandberg, Susan Wojcicki, Shigeru Miyamoto, Sid Meier, Stephen Wolfram, Sebastian Thrun, Susan Kare, Sal Khan, Stewart Butterfield, Seymour Cray, Seymour Papert, Solomon Hykes, Shafi Goldwasser, Silvio Micali, Sophie Wilson, Scott Guthrie, Stephen Cook, Sandi Metz
Tim Berners-Lee, Tim Cook, Tim Sweeney, Tony Hoare, Taylor Otwell, Ted Nelson, Tom Anderson, Travis Kalanick, Tobias Lütke|Tobi Lutke, Theo de Raadt, Tim O'Reilly, Thomas Kurtz, Tommy Flowers
Ursula Burns, Uri Levine, Udi Manber, Urs Hölzle, Ulrich Drepper
Vint Cerf, Vitalik Buterin, Vannevar Bush, Virginia Rometty|Ginni Rometty, Vinod Khosla, Valerie Thomas, Vladimir Vapnik
Ward Cunningham, Whitfield Diffie, Werner Vogels, Wes McKinney, William Shockley, Will Wright, Whitney Wolfe Herd, William Hewlett, Wietse Venema
Yann LeCun, Yukihiro Matsumoto|Matz, Yoshua Bengio, Yehuda Katz
Zed Shaw, Zach Holman` },

  country: { words: `
Argentina, Australia, Austria, Albania, Algeria, Angola, Armenia, Azerbaijan, Afghanistan, Andorra
Brazil, Belgium, Bulgaria, Bahamas, Bolivia, Bangladesh, Belarus, Bahrain, Barbados, Bosnia and Herzegovina|Bosnia, Botswana, Belize, Bhutan, Benin, Brunei, Burkina Faso, Burundi
Canada, China, Chile, Colombia, Croatia, Cuba, Cyprus, Czech Republic|Czechia, Costa Rica, Cambodia, Cameroon, Congo, Chad, Cape Verde, Comoros, Central African Republic
Denmark, Dominican Republic, Dominica, Djibouti
Egypt, England, Ethiopia, Ecuador, Estonia, El Salvador, Eritrea, Equatorial Guinea, Eswatini
France, Finland, Fiji
Germany, Greece, Georgia, Ghana, Guatemala, Guyana, Guinea, Grenada, Gabon, Gambia, Guinea-Bissau
Hungary, Haiti, Honduras
Italy, India, Israel, Ireland, Iceland, Iran, Iraq, Indonesia, Ivory Coast
Japan, Jamaica, Jordan
Kenya, Kuwait, Kazakhstan, Kosovo, Kyrgyzstan, Kiribati
Lebanon, Luxembourg, Latvia, Lithuania, Libya, Liechtenstein, Laos, Liberia, Lesotho
Mexico, Morocco, Malaysia, Malta, Monaco, Mongolia, Madagascar, Maldives, Moldova, Montenegro, Myanmar, Mozambique, Mauritius, Mali, Malawi, Mauritania, Micronesia, Marshall Islands
Netherlands, Norway, New Zealand, Nigeria, Nepal, North Korea, Nicaragua, Namibia, Niger, North Macedonia, Nauru
Oman
Portugal, Poland, Peru, Philippines, Pakistan, Panama, Paraguay, Papua New Guinea, Palau
Qatar
Russia, Romania, Rwanda
Spain, Sweden, Switzerland, South Africa, South Korea, Singapore, Scotland, Saudi Arabia, Serbia, Slovakia, Slovenia, Sri Lanka, Syria, Sudan, Somalia, Senegal, Samoa, San Marino, Suriname, Sierra Leone, Seychelles, South Sudan, Solomon Islands
Thailand, Turkey|Türkiye, Tunisia, Taiwan, Tanzania, Tajikistan, Turkmenistan, Togo, Tonga, Trinidad and Tobago, Tuvalu
United States|USA|US|United States of America, United Kingdom|UK, Ukraine, Uruguay, Uganda, Uzbekistan, United Arab Emirates|UAE
Vietnam, Venezuela, Vatican City|Vatican, Vanuatu
Wales
Yemen
Zimbabwe, Zambia` },

  city: { words: `
Amsterdam, Athens, Atlanta, Austin, Auckland, Antwerp, Abu Dhabi, Ankara, Ashdod, Anchorage, Albuquerque, Amman, Adelaide, Aberdeen
Berlin, Barcelona, Boston, Bangkok, Brussels, Budapest, Beijing, Baltimore, Buenos Aires, Birmingham, Bristol, Bangalore|Bengaluru, Bucharest, Brisbane, Beirut, Bogota, Basel, Belgrade, Be'er Sheva|Beer Sheva, Bologna
Chicago, Cairo, Copenhagen, Cape Town, Cologne, Calgary, Cleveland, Cincinnati, Charlotte, Cambridge, Cardiff, Casablanca, Canberra, Columbus, Chennai, Cannes, Cork
Dublin, Dubai, Dallas, Denver, Detroit, Delhi, Dresden, Düsseldorf, Damascus, Dakar, Dhaka, Doha, Durban, Darwin
Edinburgh, Eilat, El Paso, Essen, Eindhoven, Edmonton
Florence, Frankfurt, Fort Worth, Fresno, Fukuoka, Freiburg
Geneva, Glasgow, Genoa, Ghent, Grenoble, Gothenburg, Gdansk, Guangzhou, Graz, Granada
Helsinki, Hamburg, Hong Kong, Houston, Honolulu, Haifa, Hanoi, Havana, Hiroshima, Hanover, Hyderabad, Ho Chi Minh City
Istanbul, Indianapolis, Innsbruck, Islamabad, Izmir, Ipswich
Jerusalem, Johannesburg, Jakarta, Jacksonville, Jaipur, Jersey City
Kyoto, Krakow, Kyiv|Kiev, Kansas City, Kuala Lumpur, Kingston, Kathmandu, Karachi, Kharkiv, Kazan, Kolkata
London, Los Angeles|LA, Las Vegas, Lisbon, Liverpool, Lyon, Lima, Leeds, Leipzig, Lagos, Lucerne, Lviv, Luxembourg, Ljubljana
Madrid, Moscow, Miami, Milan, Munich, Manchester, Melbourne, Montreal, Mumbai, Mexico City, Marseille, Minneapolis, Memphis, Manila, Minsk, Milwaukee, Malmo, Malaga, Marrakesh, Modi'in|Modiin
New York|New York City|NYC, Naples, Nice, Nashville, New Orleans, New Delhi, Nairobi, Netanya, Nuremberg, Nagoya, Nazareth, Nottingham, Newark, Newcastle
Oslo, Orlando, Oxford, Osaka, Ottawa, Odessa|Odesa, Oakland, Oklahoma City, Omaha, Oulu
Paris, Prague, Philadelphia, Phoenix, Portland, Porto, Pittsburgh, Palo Alto, Perth, Panama City, Palermo, Pisa, Petah Tikva, Plymouth
Quebec City|Quebec, Quito, Queenstown, Qingdao
Rome, Rio de Janeiro|Rio, Riga, Rotterdam, Raleigh, Reykjavik, Richmond, Rochester, Riyadh, Ramat Gan, Reno, Rabat
San Francisco, Seattle, Sydney, Singapore, Stockholm, Shanghai, San Diego, Seoul, San Jose, Sao Paulo, Santiago, Sacramento, Stuttgart, Seville, Sofia, St. Petersburg|Saint Petersburg, Salt Lake City, Sheffield, Strasbourg, Sarajevo, Salzburg, Shenzhen, Sapporo, San Antonio, Southampton
Tokyo, Toronto, Tel Aviv, Tampa, Turin, Toulouse, Tehran, Taipei, Tallinn, Tbilisi, Tucson, Tunis, Tiberias, Tulsa
Utrecht, Uppsala, Ulm, Ulaanbaatar, Uman
Vienna, Venice, Vancouver, Valencia, Vilnius, Verona, Versailles, Victoria, Valletta
Warsaw, Washington, Wellington, Winnipeg, Wuhan, Wroclaw, Wichita, Winchester
Xi'an|Xian, Xiamen
Yokohama, Yerevan, York, Yekaterinburg, Yonkers, Yangon
Zurich, Zagreb, Zaragoza, Zhytomyr` },

  animal: { words: `
Ant, Alligator, Alpaca, Anteater, Antelope, Albatross, Armadillo, Anaconda, Anchovy, Aardvark, Axolotl
Bear, Bat, Bee, Beaver, Butterfly, Buffalo, Bison, Badger, Baboon, Beetle, Bull, Blue whale, Barracuda, Bobcat, Boar, Bumblebee
Cat, Cow, Camel, Crab, Crocodile, Chicken, Cheetah, Chameleon, Crow, Cobra, Chipmunk, Chimpanzee|Chimp, Caterpillar, Cricket, Cockroach, Coyote, Cougar, Crane, Canary, Clownfish, Capybara, Chinchilla, Caribou, Catfish
Dog, Dolphin, Duck, Donkey, Deer, Dragonfly, Dingo, Dove, Dinosaur, Dragon, Dodo, Dormouse, Dugong
Elephant, Eagle, Eel, Emu, Elk, Echidna, Earthworm, Egret, Elephant seal
Fox, Frog, Fish, Flamingo, Falcon, Ferret, Fly, Firefly, Flea, Flying fish, Finch
Giraffe, Goat, Gorilla, Goose, Goldfish, Grasshopper, Gecko, Gazelle, Guinea pig, Gibbon, Gnu, Groundhog, Gopher
Horse, Hippopotamus|Hippo, Hamster, Hedgehog, Hyena, Hawk, Hen, Hummingbird, Heron, Hornet, Hare, Husky, Halibut
Iguana, Impala, Ibex, Ibis, Inchworm, Indri
Jellyfish, Jaguar, Jackal, Jackrabbit, Jay, Jerboa
Kangaroo, Koala, Kiwi, Kitten, Komodo dragon, Killer whale, Krill, Kookaburra, Kingfisher, King cobra, Kudu
Lion, Lizard, Leopard, Llama, Lobster, Lemur, Ladybug, Lynx, Lamb, Lark, Leech, Locust, Lemming
Monkey, Mouse, Moose, Mole, Mosquito, Moth, Meerkat, Manatee, Mule, Mongoose, Magpie, Mammoth, Manta ray, Mantis, Marmot, Mallard
Narwhal, Newt, Nightingale, Nautilus, Numbat
Octopus, Owl, Ostrich, Otter, Orangutan, Orca, Ox, Opossum|Possum, Oyster, Ocelot, Oriole, Okapi, Oryx
Panda, Penguin, Pig, Parrot, Pigeon, Peacock, Panther, Puma, Pelican, Polar bear, Porcupine, Platypus, Python, Puppy, Pony, Piranha, Puffin, Pufferfish, Praying mantis, Partridge, Pike, Pheasant
Quail, Quokka, Queen bee, Quoll, Quetzal
Rabbit, Raccoon, Rat, Rhinoceros|Rhino, Rooster, Raven, Reindeer, Rattlesnake, Robin, Ram, Red panda, Ray, Roadrunner
Shark, Snake, Sheep, Seal, Squirrel, Spider, Swan, Snail, Sloth, Starfish, Skunk, Scorpion, Seahorse, Salmon, Squid, Shrimp, Swordfish, Sea lion, Sparrow, Seagull, Stingray, Stork, Salamander, Swallow, Slug, Stag, Sardine
Tiger, Turtle, Tortoise, Toad, Turkey, Tuna, Toucan, Termite, Trout, Tarantula, Tapir, Tick, Tasmanian devil, Tadpole
Uakari, Urchin, Unicornfish
Vulture, Viper, Vole, Vampire bat, Vicuna
Wolf, Whale, Walrus, Wombat, Woodpecker, Wasp, Weasel, Worm, Warthog, Wolverine, Wildcat, Wren, Wallaby, Wildebeest, Water buffalo
Xerus, X-ray tetra, Xenops
Yak, Yellowjacket, Yorkshire terrier
Zebra, Zebrafish, Zebu` },

  badvar: { judged: true, words: `
aaa, arr2, array_final_FINAL, anotherTemp; blah, butWhy, bool1; cnt2, copyOfCopy, couldBeNull; data2, dataData, doNotUse; eee, elementThingy, errorMaybe; foo, finalFinal, fooBarBaz; gimmeData, gg, godObject; helperHelper, hmm, hackyThing; iii, idkWhatThisIs, isNotUnready; jj, justInCase, junkDrawer; kk, kludge, keepThisForNow; l1lIl, listOfListOfLists, lol; myVar, magicNumber7, managerManager, meh; newNew, notSure, nope; oO0, oldNew, objectObject; plsWork, ptrptr, pizza; qwerty, quickHack, qq; result2, res_res, reallyFinal; stuff, stringButActuallyInt, sss; temp, tmp2, thing, theOtherOne; utilsUtils, unused2, unknownThing; val_val, veryTemp, vvv; whatever, whyIsThisHere, widgetThing; xx, x1x2x3, xTemp; yy, yesNo, yetAnotherTemp; zz, zeroButOne, z_index_9999` },

  excuse: { judged: true, sep: ';', words: `
A cosmic ray flipped a bit; Actually, that's a feature; Almost certainly DNS; Blame the cache; But it passed on CI; Can't reproduce, closing; Clear your cookies; DNS. It's always DNS; Docker did it; Everything was green on Friday; Edge case, nobody does that; Fixed in the next release; Friday deploy, what did you expect; Git ate my changes; Great question, ask the previous dev; Haven't touched that code in years; Huh, that's weird; It works on my machine; Intermittent network issue; JavaScript being JavaScript; Just refresh the page; Known issue, it's in the backlog; Kubernetes restarted the pod; Legacy code; Leap year; Must be a time zone thing; Merge went the wrong way; Nobody told me that was a requirement; Not a bug, a feature; Only happens in Internet Explorer; Off by one. Or two; Production data is weird; Probably a race condition; QA signed off on it; Quick fix from 2014, still holding; Regex; Requirements changed at lunch; Someone else's microservice; Solar flare; The tests passed; That's how the docs say it works; User error; Undocumented behavior; Vendor problem, we opened a ticket; VPN was on; Works in staging; We don't support that browser; XML; Xcode updated itself overnight; You're holding it wrong; You must have an old version; Zero users reported it; Zoom call interrupted me mid-commit` },

  commit: { judged: true, sep: ';', words: `
asdf; add stuff; actually fix it this time; bug fix; bump version again; big refactor, sorry; changes; clean up my own mess; do not merge; delete dead code (I hope); eh, good enough; emergency fix for the emergency fix; fix; final_v2_REAL; fixed the fix; going home; getting there; hope this works; hotfix for the hotfix; initial commit; it compiles; just testing; Jira told me to; keep this or prod dies; kill flaky test; leave this for Monday; last commit today, promise; more fixes; make it work; misc; now it works; no idea why this works; oops; one more try; please work; push before lunch; quick fix; quit touching this file; revert revert revert; refactor; remove secret key from repo; small change (412 files); save work; stuff; temp; trying again; todo: write message; update; undo everything; ugh; very final version; version bump; wip; works now, don't touch; why; xxx fix later; x; yolo; yet another fix; zzz 3am commit; zero tests, full confidence` },

  meeting: { judged: true, sep: ';', words: `
Any blockers?; Action items; Are you on mute?; Bandwidth; Back to the agenda; Can everyone see my screen?; Circle back; Deep dive; Do we have a ticket for that?; EOD; Estimate? Two weeks; Five more minutes; From a technical perspective; Good morning everyone; Give me two weeks; Hard stop at eleven; How hard can it be?; I'll take this offline; I think you're on mute; Just a small change; Jumping to another call; Keep me posted; Kicking it to next sprint; Let's take this offline; Low-hanging fruit; Looks good to me; My internet is bad today; MVP first; No updates from my side; Next slide please; One more thing; Out of scope; Off the top of my head; Per my last email; Ping me later; Parking lot; Quick question; Quick win; Roadmap; Reach out to them; Right, so...; Sorry, I was on mute; Same as yesterday; Story points; This could have been an email; Touch base; Two weeks; Unmute yourself; Users will never notice; Velocity is down; Value add; We'll fix it after launch; What's the ETA?; Who owns this?; X-functional alignment; XL t-shirt size; You're on mute; Yesterday I worked on the bug; Zoom is frozen; Zero blockers` },
};
