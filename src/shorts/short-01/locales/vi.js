import { SHORT1_BGM } from './bgm.js';

export const short1Vi = {
  lang: 'vi',
  bgm: SHORT1_BGM,
  timings: {
    section1: {
      durationInFrames: 815,
      beats: [0, 187, 394, 656, 815],
    },
    section2: {
      durationInFrames: 350,
      phase2Start: 132,
      counterRange: [12, 92],
      connectorStart: 88,
      connectorEnd: 126,
      clientEnterFrames: [158, 182, 209, 231, 264, 287, 304],
    },
    section3: {
      durationInFrames: 575,
      phases: [0, 165, 273, 372, 465, 575],
    },
    section4: {
      durationInFrames: 780,
      videoSrc: 'short-01/edited/ai-artifacts-install_9x16_28s.mp4',
      playbackRate: 1,
      readyAt: 735,
      headerPhases: [
        {
          start: 0,
          end: 171,
          step: '01 / 04',
          accent: '#38bdf8',
          line1: 'STEP 01 · INSTALL',
          line2: 'SEARCH AI ARTIFACTS',
        },
        {
          start: 171,
          end: 334,
          step: '01 / 04',
          accent: '#38bdf8',
          line1: 'STEP 01 · OTHER IDEs',
          line2: 'OPEN VSX & GITHUB',
        },
        {
          start: 334,
          end: 453,
          step: '02 / 04',
          accent: '#38bdf8',
          line1: 'STEP 02 · SETUP',
          line2: 'CLICK RUN INSTALLER',
        },
        {
          start: 453,
          end: 604,
          step: '03 / 04',
          accent: '#fbbf24',
          line1: 'STEP 03 · CONNECT',
          line2: 'SELECT YOUR AI CLIENTS',
        },
        {
          start: 604,
          end: 735,
          step: '04 / 04',
          accent: '#38bdf8',
          line1: 'STEP 04 · RELOAD',
          line2: 'RELOAD & NEW CHAT',
        },
        {
          start: 735,
          end: 780,
          step: '✓ READY',
          accent: '#34d399',
          line1: "YOU'RE ALL SET",
          line2: 'READY TO REVIEW ARTIFACTS',
        },
      ],
    },
    section5: {
      durationInFrames: 1392,
      videoSrc: 'short-01/edited/short1-sec5-demo_9x16_v2.mp4',
      playbackRate: 1,
      headerPhases: [
        {
          start: 0,
          end: 395,
          step: '01 / 05',
          accent: '#38bdf8',
          line1: 'STEP 01 · PROMPT & PREVIEW',
          line2: 'AUTO-RENDER ARTIFACT',
        },
        {
          start: 395,
          end: 690,
          step: '02 / 05',
          accent: '#fbbf24',
          line1: 'STEP 02 · INLINE COMMENTS',
          line2: 'BATCH REVIEW & ROUND 2',
        },
        {
          start: 690,
          end: 830,
          step: '03 / 05',
          accent: '#a78bfa',
          line1: 'STEP 03 · TAB RECOVERY',
          line2: 'REOPEN INSTANTLY',
        },
        {
          start: 830,
          end: 1025,
          step: '04 / 05',
          accent: '#34d399',
          line1: 'STEP 04 · EXECUTE PLAN',
          line2: 'READ & IMPLEMENT CODE',
        },
        {
          start: 1025,
          end: 1392,
          step: '05 / 05',
          accent: '#38bdf8',
          line1: 'STEP 05 · CODE REVIEW',
          line2: 'CROSS-AGENT VERIFICATION',
        },
      ],
    },
    section6: {
      durationInFrames: 788,
      beats: [0, 201, 514, 788],
    },
    section7: {
      durationInFrames: 390,
      beat2Start: 201,
    },
  },
  sections: {
    section1: {
      audio: {
        src: 'short-01/audio/vi/sec1.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 187,
          accent: '#38bdf8',
          text: 'AI của mình tự mở một trang xem trước Markdown gọn gàng, dễ đọc bên ngoài khung chat mỗi khi mình lên kế hoạch cùng nó.',
        },
        {
          start: 187,
          end: 394,
          accent: '#38bdf8',
          text: 'Mình có thể bôi đen bất kỳ đoạn nào để bình luận, đặt câu hỏi, hay bỏ phần thừa—rồi gửi tất cả về cho agent trong một lượt duy nhất.',
        },
        {
          start: 394,
          end: 656,
          accent: '#38bdf8',
          text: 'Plan thì nằm ngoài khung chat, agent cập nhật trực tiếp lên plan—mình vừa xem vừa chat, không cần cuộn lên xem plan, không đứt mạch review sau 2–3 lần chat.',
        },
        {
          start: 656,
          end: 815,
          accent: '#34d399',
          text: 'Khi review xong, agent đọc trực tiếp plan hoàn thiện, không phải xem lại chat và thực thi chính xác.',
        },
      ],
    },
    section2: {
      audio: {
        src: 'short-01/audio/vi/sec2.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 132,
          accent: '#38bdf8',
          text: 'Mình đã làm thế nào? Mình sử dụng extension AI Artifacts cho VS Code—',
        },
        {
          start: 132,
          end: 350,
          accent: '#38bdf8',
          text: 'chạy mượt mà với Cursor, Claude Code, Codex, GitHub Copilot, Windsurf, Cline và Antigravity.',
        },
      ],
    },
    section3: {
      audio: {
        src: 'short-01/audio/vi/sec3.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 165,
          accent: '#38bdf8',
          text: 'Extension có sẵn Skill, MCP Server chạy local và giao diện review gắn vào VS Code—',
        },
        {
          start: 165,
          end: 273,
          accent: '#38bdf8',
          text: 'giúp AI có thể tạo bản kế hoạch và đặc tả có cấu trúc ngoài khung chat,',
        },
        {
          start: 273,
          end: 372,
          accent: '#38bdf8',
          text: 'tự động mở trang preview có code, table và sơ đồ Mermaid,',
        },
        {
          start: 372,
          end: 465,
          accent: '#fbbf24',
          text: 'cho phép bạn bôi đen bất kỳ đoạn nào để bình luận và đặt câu hỏi,',
        },
        {
          start: 465,
          end: 575,
          accent: '#34d399',
          text: 'rồi đọc toàn bộ góp ý cùng lúc để sửa tài liệu ngay tại chỗ.',
        },
      ],
    },
    section4: {
      audio: {
        src: 'short-01/audio/vi/sec4.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 171,
          accent: '#38bdf8',
          text: 'Để tải về, bạn tìm AI Artifacts trong mục VS Code Extensions và bấm Install.',
        },
        {
          start: 171,
          end: 334,
          accent: '#38bdf8',
          text: 'Với các IDE khác, bạn có thể tìm trên Open VSX hoặc tải từ GitHub Releases.',
        },
        {
          start: 334,
          end: 453,
          accent: '#38bdf8',
          text: 'Khi thông báo cài đặt hiện lên ở góc màn hình, bấm Run Installer.',
        },
        {
          start: 453,
          end: 604,
          accent: '#fbbf24',
          text: 'Tiếp theo, chỉ cần chọn các AI client bạn đang dùng và bấm OK để chạy trình cài đặt.',
        },
        {
          start: 604,
          end: 780,
          accent: '#38bdf8',
          readyAccent: '#34d399',
          readyAt: 735,
          text: 'Khi cài xong, bấm Reload Window—sau đó bạn có thể mở 1 đoạn chat mới và trải nghiệm ngay.',
        },
      ],
    },
    section5: {
      audio: {
        src: 'short-01/audio/vi/sec5.mp3',
        playbackRate: 1,
      },
      audioSteps: [],
      captions: [
        {
          start: 0,
          end: 116,
          accent: '#38bdf8',
          text: 'Đầu tiên, yêu cầu agent của bạn tạo 1 artifact để bạn review.',
        },
        {
          start: 116,
          end: 238,
          accent: '#38bdf8',
          text: 'Sau đó, nó sẽ tạo và mở một trang xem trước Markdown ngay cạnh khung chat,',
        },
        {
          start: 238,
          end: 387,
          accent: '#38bdf8',
          text: 'không gian rộng rãi, có sơ đồ trực quan, bảng biểu rõ ràng và phần đặc tả code sạch đẹp.',
        },
        {
          start: 387,
          end: 483,
          accent: '#fbbf24',
          text: 'Mình sẽ chọn text của các phần cần để lại comment cho agent.',
        },
        {
          start: 483,
          end: 575,
          accent: '#fbbf24',
          text: 'Bấm Review, và agent sẽ xử lý từng góp ý một,',
        },
        {
          start: 575,
          end: 659,
          accent: '#fbbf24',
          text: 'cập nhật thẳng các chỉnh sửa sang vòng 2 ngay tại chỗ.',
        },
        {
          start: 659,
          end: 826,
          accent: '#a78bfa',
          text: 'Và trong lúc làm việc, nếu có lỡ tay đóng mất tab artifact, mình chỉ cần nhắn cho agent mở lại ngay lập tức.',
        },
        {
          start: 826,
          end: 893,
          accent: '#34d399',
          text: 'Kế hoạch đã ổn, mình bấm Proceed.',
        },
        {
          start: 893,
          end: 1003,
          accent: '#34d399',
          text: 'AI sẽ đọc đúng bản kế hoạch đã chốt và bắt tay triển khai theo kế hoạch.',
        },
        {
          start: 1003,
          end: 1170,
          accent: '#38bdf8',
          text: 'Tiếp theo, để nhờ một AI khác review lại kết quả, mình lấy prompt kết nối artifact cho agent.',
        },
        {
          start: 1170,
          end: 1289,
          accent: '#38bdf8',
          text: 'AI mới sẽ đối chiếu code với bản kế hoạch và xuất ra một báo cáo hoàn chỉnh.',
        },
        {
          start: 1289,
          end: 1392,
          accent: '#34d399',
          text: 'Xác nhận mọi thứ đã đạt chuẩn và sẵn sàng triển khai.',
        },
      ],
    },
    section6: {
      audio: {
        src: 'short-01/audio/vi/sec6.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 201,
          accent: '#38bdf8',
          text: 'Đó mới chỉ là một plan. Vậy nếu một tính năng lớn cần nhiều tài liệu, nhiều khung chat và nhiều AI agent thì sao?',
        },
        {
          start: 201,
          end: 354,
          accent: '#a78bfa',
          text: 'Với tính năng phiên làm việc, bạn gom toàn bộ kế hoạch, tài liệu tham khảo và quy tắc chung vào một nơi.',
        },
        {
          start: 354,
          end: 514,
          accent: '#a78bfa',
          text: 'Mỗi khi mở chat mới hay đổi sang AI khác, chỉ cần bấm Connect là nạp lại toàn bộ ngữ cảnh ngay.',
        },
        {
          start: 514,
          end: 643,
          accent: '#34d399',
          text: 'Hay hơn nữa, mình có thể cho Codex triển khai trong lúc Claude chờ sẵn ở phòng chờ—',
        },
        {
          start: 643,
          end: 788,
          accent: '#34d399',
          text: 'xong việc Codex tự động gọi Claude dậy review, bạn không cần tự chat để gọi Claude.',
        },
      ],
    },
    section7: {
      audio: {
        src: 'short-01/audio/vi/sec7.mp3',
        playbackRate: 1,
      },
      captions: [
        {
          start: 0,
          end: 201,
          accent: '#f59e0b',
          text: "Nếu bạn muốn mình làm video tiếp theo về tính năng phiên làm việc và quy trình multi-agent, hãy bình luận 'Multi-Agent Workflow'.",
        },
        {
          start: 201,
          end: 390,
          accent: '#34d399',
          text: 'Để dùng thử ngay, hãy tìm và cài đặt AI Artifacts trên VS Code Marketplace hoặc Open VSX.',
        },
      ],
    },
  },
};
