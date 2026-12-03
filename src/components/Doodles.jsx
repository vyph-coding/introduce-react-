export function HeartDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22.2 34.5C22.2 34.5 6.5 24.4 5.5 14.3C4.8 7.5 10.6 3.7 16.1 5.6C19.3 6.7 21.3 9.7 22 11.4C22.8 9.2 25.4 6.1 29.1 5.5C34.5 4.7 39.2 8.7 38.4 15.1C37.2 24.3 22.2 34.5 22.2 34.5Z"
        stroke="#181818"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloverFlowerDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Green stem */}
      <path
        d="M32 45C31 58 31 74 32 90"
        stroke="#4fb565"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M32 45C31 58 31 74 32 90"
        stroke="#181818"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 0"
        opacity="0.3"
      />
      {/* 4-petal white flower */}
      <path
        d="M32 28C28 16 17 11 12 18C7 25 14 34 25 35C13 37 8 46 15 52C22 57 30 50 32 40C35 51 43 56 50 50C57 44 50 36 39 35C50 33 56 24 49 17C42 11 34 18 32 28Z"
        fill="#ffffff"
        stroke="#181818"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="34" r="4.5" fill="#f6e049" stroke="#181818" strokeWidth="1.8" />
    </svg>
  );
}

export function SparkleDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Small left diamond */}
      <path
        d="M14 14C14.8 18.8 17.5 21.2 22 22C17.5 22.8 14.8 25.2 14 30C13.2 25.2 10.5 22.8 6 22C10.5 21.2 13.2 18.8 14 14Z"
        stroke="#181818"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Larger right 4-point star */}
      <path
        d="M42 5C43.5 14.2 48.2 18.8 57 20.5C48.2 22.2 43.5 26.8 42 36C40.5 26.8 35.8 22.2 27 20.5C35.8 18.8 40.5 14.2 42 5Z"
        stroke="#181818"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AppleSticker({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M28 14C28 9 32 6 36 6"
        stroke="#5c4033"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M27 14C21 10 14 13 13 20C11.5 31 18 46 25 46C27 46 27.5 44.8 29 44.8C30.5 44.8 31.2 46 33.2 46C40.5 46 46 31 44.5 20C43.5 13 36.5 10 30.5 14C29.3 14.8 28.2 14.8 27 14Z"
        fill="#72c459"
        stroke="#3c7a2d"
        strokeWidth="1.6"
      />
      <ellipse cx="21.5" cy="23" rx="3" ry="6" transform="rotate(-18 21.5 23)" fill="#a5e38c" opacity="0.7" />
    </svg>
  );
}

export function RibbonFlowerDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Vertical pink ribbon */}
      <path
        d="M44 10L62 12L86 106L72 110L44 10Z"
        fill="#f5a2c6"
        stroke="#181818"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Horizontal pink ribbon */}
      <path
        d="M78 96L158 84L168 97L84 114L78 96Z"
        fill="#f47aa6"
        stroke="#181818"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Green leaves */}
      <path
        d="M72 108C52 102 36 112 28 124C44 128 60 124 74 114Z"
        fill="#69bd5d"
        stroke="#181818"
        strokeWidth="1.5"
      />
      <path
        d="M84 110C102 108 118 120 124 134C106 135 90 128 80 116Z"
        fill="#57ad52"
        stroke="#181818"
        strokeWidth="1.5"
      />
      <path
        d="M78 114C66 126 64 138 68 145C78 139 84 129 85 116Z"
        fill="#7ad06c"
        stroke="#181818"
        strokeWidth="1.5"
      />
      {/* Yellow blooming flower */}
      <g transform="translate(78, 108)">
        <ellipse cx="0" cy="-12" rx="7" ry="11" fill="#f9ea59" stroke="#181818" strokeWidth="1.4" />
        <ellipse cx="11" cy="-3" rx="11" ry="7" transform="rotate(-18 11 -3)" fill="#f9ea59" stroke="#181818" strokeWidth="1.4" />
        <ellipse cx="7" cy="10" rx="7" ry="11" transform="rotate(-35 7 10)" fill="#f9ea59" stroke="#181818" strokeWidth="1.4" />
        <ellipse cx="-8" cy="10" rx="7" ry="11" transform="rotate(35 -8 10)" fill="#f9ea59" stroke="#181818" strokeWidth="1.4" />
        <ellipse cx="-11" cy="-3" rx="11" ry="7" transform="rotate(18 -11 -3)" fill="#f9ea59" stroke="#181818" strokeWidth="1.4" />
        <circle cx="0" cy="1" r="6" fill="#f3a638" stroke="#181818" strokeWidth="1.4" />
      </g>
    </svg>
  );
}
