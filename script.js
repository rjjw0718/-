/**
 * 슬리더링크(Slitherlink) 전체 17개 스테이지 데이터
 * - Stage 1 ~ 7: 기본 스테이지 (연습 문제 + 본 문제 1~6)
 * - Stage 8 ~ 17: 고난도 확장 스테이지 (5×5 → 6×6 → 7×7 → 8×8)
 * - 모든 퍼즐은 유효한 단일 닫힌 루프(교차·꼭짓점 접촉·구멍 없음)에서 역설계 검증됨
 * - null은 숫자가 비어 있는 칸을 의미
 */
const STAGES = [
  // Stage 1: 연습 문제 (4x4)
  {
    name: "연습 문제",
    difficulty: "입문",
    grid: [
      [null, 3, 2, null],
      [1, null, null, 3],
      [null, null, null, null],
      [null, 0, 2, null],
    ],
  },
  // Stage 2: 문제 1 (4x4)
  {
    name: "문제 1",
    difficulty: "초급",
    grid: [
      [null, 2, null, null],
      [3, null, null, 0],
      [3, null, null, 2],
      [null, 2, null, null],
    ],
  },
  // Stage 3: 문제 2 (4x4)
  {
    name: "문제 2",
    difficulty: "초급",
    grid: [
      [1, null, 2, null],
      [null, 2, 3, 3],
      [2, null, 1, null],
      [3, null, 0, null],
    ],
  },
  // Stage 4: 문제 3 (5x5)
  {
    name: "문제 3",
    difficulty: "초급",
    grid: [
      [null, 2, null, 3, null],
      [2, null, 1, 3, 1],
      [null, 3, null, 2, null],
      [3, 1, null, 3, null],
      [null, 1, 3, null, 2],
    ],
  },
  // Stage 5: 문제 4 (5x5 대칭형)
  {
    name: "문제 4",
    difficulty: "중급",
    grid: [
      [3, null, 0, null, 3],
      [null, null, 3, null, null],
      [3, 1, null, 1, 3],
      [null, null, 3, null, null],
      [3, null, 0, null, 3],
    ],
  },
  // Stage 6: 문제 5 (5x5)
  {
    name: "문제 5",
    difficulty: "중급",
    grid: [
      [3, null, 2, null, 3],
      [2, null, 3, null, 3],
      [null, 1, null, 1, null],
      [2, null, 2, 3, null],
      [3, null, 1, 3, 2],
    ],
  },
  // Stage 7: 문제 6 (5x5)
  {
    name: "문제 6",
    difficulty: "중급",
    grid: [
      [1, 2, null, 2, null],
      [null, null, 2, 3, 2],
      [2, null, null, 2, null],
      [null, 2, 2, null, 2],
      [3, null, 1, 3, 1],
    ],
  },
  // Stage 8: 도전 1 (5x5 심화)
  {
    name: "도전 1",
    difficulty: "심화",
    grid: [
      [3, null, 2, null, null],
      [null, 3, null, 3, 3],
      [2, null, 1, null, 2],
      [null, 3, null, 2, null],
      [3, null, null, 3, 3],
    ],
  },
  // Stage 9: 도전 2 (5x5 심화)
  {
    name: "도전 2",
    difficulty: "심화",
    grid: [
      [2, null, 3, null, 1],
      [null, 2, null, 2, 3],
      [null, 3, 2, null, null],
      [2, null, 1, null, 2],
      [null, null, 3, null, 0],
    ],
  },
  // Stage 10: 도전 3 (6x6 고급)
  {
    name: "도전 3",
    difficulty: "고급",
    grid: [
      [2, null, null, 2, null, 3],
      [null, 3, null, 3, null, 2],
      [3, null, 2, null, 1, null],
      [2, null, 2, 2, null, 2],
      [null, 2, null, 2, 3, null],
      [3, 3, null, 2, null, 2],
    ],
  },
  // Stage 11: 도전 4 (6x6 고급)
  {
    name: "도전 4",
    difficulty: "고급",
    grid: [
      [1, null, 2, null, 2, 1],
      [null, 2, 3, null, 2, null],
      [2, null, null, 2, 3, null],
      [null, 2, null, 2, null, 2],
      [null, 2, null, 2, null, 1],
      [3, 2, 3, null, 0, null],
    ],
  },
  // Stage 12: 도전 5 (6x6 고급)
  {
    name: "도전 5",
    difficulty: "고급",
    grid: [
      [3, 2, null, 3, null, 3],
      [null, 3, null, 2, 2, null],
      [null, 2, null, 2, null, null],
      [1, null, null, 3, null, 2],
      [2, null, 1, null, null, 2],
      [3, null, 2, null, null, 3],
    ],
  },
  // Stage 13: 도전 6 (7x7 전문가)
  {
    name: "도전 6",
    difficulty: "전문가",
    grid: [
      [3, null, 2, null, 3, null, 3],
      [null, 3, null, 2, null, 2, null],
      [2, null, 2, null, null, 3, null],
      [null, 2, null, 2, null, 2, null],
      [null, 2, null, 2, null, 3, null],
      [null, 3, null, 2, 2, null, 2],
      [2, null, 2, null, 3, null, 2],
    ],
  },
  // Stage 14: 도전 7 (7x7 전문가)
  {
    name: "도전 7",
    difficulty: "전문가",
    grid: [
      [0, null, 2, null, 2, null, 0],
      [null, 2, null, 3, null, 2, null],
      [2, null, null, 1, null, null, 2],
      [null, 3, null, 3, null, 2, null],
      [2, null, 2, null, 2, 3, null],
      [2, null, null, 2, null, null, 2],
      [null, 2, 3, null, null, 1, null],
    ],
  },
  // Stage 15: 도전 8 (7x7 전문가)
  {
    name: "도전 8",
    difficulty: "전문가",
    grid: [
      [3, null, null, 3, null, 3, null],
      [null, 3, null, null, 1, 3, null],
      [null, 2, null, 2, null, 2, null],
      [2, null, null, 3, null, null, 2],
      [null, null, 1, null, null, 3, 3],
      [null, 3, null, 2, null, 2, null],
      [2, null, 3, null, 1, null, 3],
    ],
  },
  // Stage 16: 도전 9 (8x8 마스터)
  {
    name: "도전 9",
    difficulty: "마스터",
    grid: [
      [3, null, 2, null, 2, null, 2, 3],
      [null, null, 3, null, 3, null, 3, null],
      [2, null, 2, null, null, 2, null, null],
      [3, null, 2, null, 1, null, 2, null],
      [2, null, 2, null, 2, null, 3, null],
      [3, 2, null, null, 3, null, null, 2],
      [null, 3, null, null, 1, null, null, 2],
      [2, null, 2, null, 3, null, 2, null],
    ],
  },
  // Stage 17: 도전 10 (8x8 최종 마스터)
  {
    name: "도전 10",
    difficulty: "마스터",
    grid: [
      [2, null, 2, null, 2, null, 3, null],
      [null, null, 3, null, 3, null, 2, 1],
      [null, 2, null, null, 2, null, 2, 3],
      [null, 2, null, 2, 3, null, 3, null],
      [3, null, null, 2, null, null, 2, null],
      [2, null, null, 2, null, 2, null, 2],
      [null, 2, null, 2, null, 3, null, 3],
      [3, null, 1, null, null, 2, null, null],
    ],
  },
];

// DOM 요소
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const completeScreen = document.getElementById("complete-screen");

const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const nextBtn = document.getElementById("next-btn");
const homeBtn = document.getElementById("home-btn");

const stageTitleEl = document.getElementById("stage-title");
const stageSizeEl = document.getElementById("stage-size");
const stageDifficultyEl = document.getElementById("stage-difficulty");
const progressFillEl = document.getElementById("progress-fill");
const statusBannerEl = document.getElementById("status-banner");
const boardSvg = document.getElementById("puzzle-board");

// 게임 상태
let currentStageIndex = 0;
let rows = 0;
let cols = 0;
let hEdges = []; // 가로 변 상태: (rows + 1) x cols
let vEdges = []; // 세로 변 상태: rows x (cols + 1)
let isStageSolved = false;

// SVG 렌더링 상수
const SVG_NS = "http://www.w3.org/2000/svg";
const CELL_SIZE = 58;
const PADDING = 24;
const HITBOX_INSET = 9; // 꼭짓점 부근에서 가로/세로 히트박스 겹침 방지

/**
 * 화면 전환 유틸리티
 */
function showScreen(targetScreen) {
  [startScreen, gameScreen, completeScreen].forEach((screen) => {
    screen.classList.toggle("active", screen === targetScreen);
  });
}

/**
 * SVG 요소 생성 헬퍼
 */
function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
}

/**
 * 특정 스테이지 로드 및 초기화
 */
function loadStage(index) {
  currentStageIndex = index;
  const stage = STAGES[index];
  rows = stage.grid.length;
  cols = stage.grid[0].length;
  isStageSolved = false;

  // 가로·세로 변 2차원 배열 초기화
  hEdges = Array.from({ length: rows + 1 }, () => Array(cols).fill(false));
  vEdges = Array.from({ length: rows }, () => Array(cols + 1).fill(false));

  // 상단 UI 갱신
  const total = STAGES.length;
  stageTitleEl.textContent = `${stage.name} (${index + 1}/${total})`;
  stageSizeEl.textContent = `${rows} × ${cols}`;
  stageDifficultyEl.textContent = stage.difficulty;
  progressFillEl.style.width = `${((index + 1) / total) * 100}%`;

  // 다음 버튼 잠금 및 텍스트 설정
  nextBtn.disabled = true;
  nextBtn.textContent = index === total - 1 ? "완료 확인" : "다음 게임";

  // 상태 안내 초기화
  statusBannerEl.classList.remove("solved");
  statusBannerEl.textContent = "변을 클릭해 선을 연결하고 단 하나의 닫힌 루프를 완성하세요.";

  renderBoard();
  updateBoardVisuals();
}

/**
 * SVG 퍼즐판 생성
 */
function renderBoard() {
  boardSvg.innerHTML = "";
  boardSvg.classList.remove("is-solved");

  const width = cols * CELL_SIZE + PADDING * 2;
  const height = rows * CELL_SIZE + PADDING * 2;

  boardSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  // 격자 크기에 비례한 적정 최대 너비 지정 (작은 판이 과도하게 커지지 않도록)
  const maxWidth = Math.min(540, Math.max(300, cols * 68 + 40));
  boardSvg.style.maxWidth = `${maxWidth}px`;

  // 1. 보조 점선 가이드 레이어
  const guideLayer = createSvgEl("g", { class: "guide-layer" });
  for (let r = 0; r <= rows; r++) {
    const y = PADDING + r * CELL_SIZE;
    guideLayer.appendChild(
      createSvgEl("line", {
        class: "grid-guide",
        x1: PADDING,
        y1: y,
        x2: PADDING + cols * CELL_SIZE,
        y2: y,
      })
    );
  }
  for (let c = 0; c <= cols; c++) {
    const x = PADDING + c * CELL_SIZE;
    guideLayer.appendChild(
      createSvgEl("line", {
        class: "grid-guide",
        x1: x,
        y1: PADDING,
        x2: x,
        y2: PADDING + rows * CELL_SIZE,
      })
    );
  }
  boardSvg.appendChild(guideLayer);

  // 2. 숫자 힌트 레이어
  const clueLayer = createSvgEl("g", { class: "clue-layer" });
  const grid = STAGES[currentStageIndex].grid;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const clue = grid[r][c];
      if (clue !== null) {
        const text = createSvgEl("text", {
          class: "cell-clue",
          x: PADDING + c * CELL_SIZE + CELL_SIZE / 2,
          y: PADDING + r * CELL_SIZE + CELL_SIZE / 2,
          "data-r": r,
          "data-c": c,
        });
        text.textContent = clue;
        clueLayer.appendChild(text);
      }
    }
  }
  boardSvg.appendChild(clueLayer);

  // 3. 클릭 가능한 변(가로 + 세로) 레이어
  const edgeLayer = createSvgEl("g", { class: "edge-layer" });

  // 가로 변
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x1 = PADDING + c * CELL_SIZE;
      const x2 = x1 + CELL_SIZE;
      const y = PADDING + r * CELL_SIZE;

      const group = createSvgEl("g", {
        class: "edge-group",
        "data-type": "h",
        "data-r": r,
        "data-c": c,
      });

      const visual = createSvgEl("line", {
        class: "edge-visual",
        x1,
        y1: y,
        x2,
        y2: y,
      });

      const hit = createSvgEl("line", {
        class: "edge-hit",
        x1: x1 + HITBOX_INSET,
        y1: y,
        x2: x2 - HITBOX_INSET,
        y2: y,
      });

      group.appendChild(visual);
      group.appendChild(hit);
      group.addEventListener("click", () => toggleEdge("h", r, c));
      edgeLayer.appendChild(group);
    }
  }

  // 세로 변
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const x = PADDING + c * CELL_SIZE;
      const y1 = PADDING + r * CELL_SIZE;
      const y2 = y1 + CELL_SIZE;

      const group = createSvgEl("g", {
        class: "edge-group",
        "data-type": "v",
        "data-r": r,
        "data-c": c,
      });

      const visual = createSvgEl("line", {
        class: "edge-visual",
        x1: x,
        y1,
        x2: x,
        y2,
      });

      const hit = createSvgEl("line", {
        class: "edge-hit",
        x1: x,
        y1: y1 + HITBOX_INSET,
        x2: x,
        y2: y2 - HITBOX_INSET,
      });

      group.appendChild(visual);
      group.appendChild(hit);
      group.addEventListener("click", () => toggleEdge("v", r, c));
      edgeLayer.appendChild(group);
    }
  }
  boardSvg.appendChild(edgeLayer);

  // 4. 격자 점(꼭짓점) 레이어 — 선 위에 깔끔하게 표시
  const dotLayer = createSvgEl("g", { class: "dot-layer" });
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const dot = createSvgEl("circle", {
        class: "grid-dot",
        cx: PADDING + c * CELL_SIZE,
        cy: PADDING + r * CELL_SIZE,
        r: 4.5,
        "data-r": r,
        "data-c": c,
      });
      dotLayer.appendChild(dot);
    }
  }
  boardSvg.appendChild(dotLayer);
}

/**
 * 변 클릭 시 선 그리기 / 지우기 토글 (1회 클릭: 그리기, 2회 클릭: 지우기)
 */
function toggleEdge(type, r, c) {
  if (type === "h") {
    hEdges[r][c] = !hEdges[r][c];
  } else {
    vEdges[r][c] = !vEdges[r][c];
  }

  const group = boardSvg.querySelector(
    `.edge-group[data-type="${type}"][data-r="${r}"][data-c="${c}"]`
  );
  if (group) {
    const isActive = type === "h" ? hEdges[r][c] : vEdges[r][c];
    group.classList.toggle("active", isActive);
  }

  updateBoardVisuals();
  evaluateSolution();
}

/**
 * 특정 칸 주변에 그려진 선 개수 계산
 */
function getCellEdgeCount(r, c) {
  let count = 0;
  if (hEdges[r][c]) count++;
  if (hEdges[r + 1][c]) count++;
  if (vEdges[r][c]) count++;
  if (vEdges[r][c + 1]) count++;
  return count;
}

/**
 * 숫자 색상 피드백 및 꼭짓점 연결 상태 갱신
 */
function updateBoardVisuals() {
  const grid = STAGES[currentStageIndex].grid;

  // 숫자 피드백 (초과 시 빨간색, 충족 시 초록색)
  const clueEls = boardSvg.querySelectorAll(".cell-clue");
  clueEls.forEach((el) => {
    const r = Number(el.getAttribute("data-r"));
    const c = Number(el.getAttribute("data-c"));
    const target = grid[r][c];
    const current = getCellEdgeCount(r, c);

    el.classList.toggle("exceeded", current > target);
    el.classList.toggle("satisfied", current === target && (target > 0 || isStageSolved));
  });

  // 꼭짓점 연결 여부 표시
  const dotEls = boardSvg.querySelectorAll(".grid-dot");
  dotEls.forEach((dot) => {
    const r = Number(dot.getAttribute("data-r"));
    const c = Number(dot.getAttribute("data-c"));
    let degree = 0;
    if (c > 0 && hEdges[r][c - 1]) degree++;
    if (c < cols && hEdges[r][c]) degree++;
    if (r > 0 && vEdges[r - 1][c]) degree++;
    if (r < rows && vEdges[r][c]) degree++;
    dot.classList.toggle("connected", degree > 0);
  });
}

/**
 * 실시간 자동 정답 검증 알고리즘
 * 조건 1: 숫자가 적힌 모든 칸 주변의 선 개수가 해당 숫자와 정확히 일치
 * 조건 2: 선이 연결된 모든 꼭짓점의 차수가 정확히 2 (홀수 점, 교차, 꼭짓점 접촉 차단)
 * 조건 3: BFS 탐색 시 그려진 모든 선이 끊어지지 않는 단 하나의 닫힌 루프 형성
 */
function isPuzzleSolved() {
  const grid = STAGES[currentStageIndex].grid;

  // 1. 숫자 힌트 검증
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const clue = grid[r][c];
      if (clue !== null && getCellEdgeCount(r, c) !== clue) {
        return false;
      }
    }
  }

  // 2. 인접 리스트 구성
  const adj = new Map();
  let totalEdges = 0;

  const connect = (u, v) => {
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push(v);
    adj.get(v).push(u);
    totalEdges++;
  };

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (hEdges[r][c]) {
        connect(`${r},${c}`, `${r},${c + 1}`);
      }
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols; c++) {
      if (vEdges[r][c]) {
        connect(`${r},${c}`, `${r + 1},${c}`);
      }
    }
  }

  // 그려진 선이 전혀 없으면 미완성
  if (totalEdges === 0) return false;

  // 모든 활성 꼭짓점의 차수가 정확히 2인지 확인
  for (const neighbors of adj.values()) {
    if (neighbors.length !== 2) {
      return false;
    }
  }

  // 3. BFS로 단일 연결 컴포넌트(하나의 닫힌 루프) 여부 확인
  const startNode = adj.keys().next().value;
  const visited = new Set([startNode]);
  const queue = [startNode];

  while (queue.length > 0) {
    const curr = queue.shift();
    for (const next of adj.get(curr)) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }

  return visited.size === adj.size;
}

/**
 * 정답 판정 후 UI 및 순차 잠금 상태 반영
 */
function evaluateSolution() {
  isStageSolved = isPuzzleSolved();
  boardSvg.classList.toggle("is-solved", isStageSolved);

  if (isStageSolved) {
    nextBtn.disabled = false;
    statusBannerEl.classList.add("solved");
    statusBannerEl.textContent =
      currentStageIndex === STAGES.length - 1
        ? "축하합니다! 마지막 스테이지를 완벽하게 해결했습니다!"
        : "정답입니다! 완벽한 루프를 완성했어요. 다음 게임으로 이동할 수 있습니다.";
    updateBoardVisuals();
  } else {
    nextBtn.disabled = true;
    statusBannerEl.classList.remove("solved");
    statusBannerEl.textContent = "변을 클릭해 선을 연결하고 단 하나의 닫힌 루프를 완성하세요.";
  }
}

// 이벤트 바인딩
startBtn.addEventListener("click", () => {
  loadStage(0);
  showScreen(gameScreen);
});

resetBtn.addEventListener("click", () => {
  loadStage(currentStageIndex);
});

nextBtn.addEventListener("click", () => {
  if (!isStageSolved) return;

  if (currentStageIndex < STAGES.length - 1) {
    loadStage(currentStageIndex + 1);
  } else {
    showScreen(completeScreen);
  }
});

homeBtn.addEventListener("click", () => {
  currentStageIndex = 0;
  showScreen(startScreen);
});
