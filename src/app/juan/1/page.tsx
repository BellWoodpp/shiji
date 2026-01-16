import type { ReactNode } from "react";
import { AnnotationTooltip } from "@/components/annotation-tooltip";
import { shijiVolumeOneLines, shijiVolumeOneTitle } from "./content";

const annotateCharacters = (text: string) => {
  const pinyinMap = {
    罴: "pí",
    貔: "pí",
    貅: "xiū",
    貙: "chū",
    嫘: "léi",
    嚣: "xiāo",
    颛: "zhuān",
    顼: "xū",
    阯: "zhǐ",
    蟠: "pán",
  } as const;

  const parts = text.split(/([罴貔貅貙嫘嚣颛顼阯蟠])/g).filter(Boolean);
  return parts.map((part, index) => {
    const pinyin = pinyinMap[part as keyof typeof pinyinMap];
    if (!pinyin) {
      return part;
    }

    if (part === "貙") {
      return (
        <AnnotationTooltip annotation="指古代一种像狸猫的猛兽" key={`${part}-${index}`}>
          <span className="annotation-term">
            <ruby className="pinyin">
              {part}
              <rt>{pinyin}</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
    }

    if (part === "嫘") {
      return (
        <AnnotationTooltip
          annotation="嫘祖是黄帝的元妃，也是传说中养蚕缫丝的发明者，被尊为“先蚕娘娘”。"
          key={`${part}-${index}`}
        >
          <span className="annotation-term">
            <ruby className="pinyin">
              {part}
              <rt>{pinyin}</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
    }

    if (part === "阯") {
      return (
        <AnnotationTooltip
          annotation="与“交趾”同义，属同一地名的不同用字。"
          key={`${part}-${index}`}
        >
          <span className="annotation-term">
            <ruby className="pinyin">
              {part}
              <rt>{pinyin}</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
    }

    return (
      <ruby className="pinyin" key={`${part}-${index}`}>
        {part}
        <rt>{pinyin}</rt>
      </ruby>
    );
  });
};

const annotatePinyin = (text: string) => {
  if (!text) {
    return [] as ReactNode[];
  }

  const segments = text
    .split(/(絜诚|蟠木|交阯|嫘祖|玄嚣|颛顼)/g)
    .filter(Boolean);
  const nodes: ReactNode[] = [];

  segments.forEach((segment, index) => {
    if (segment === "絜诚") {
      nodes.push(
        <AnnotationTooltip
          annotation="絜诚：意思是“洁身诚意”，用来形容一个人品行高洁且内心真诚。"
          key={`jiecheng-${index}`}
        >
          <span className="annotation-term">
            <ruby className="pinyin">
              絜<rt>jié</rt>
            </ruby>
            <ruby className="pinyin">
              诚<rt>chéng</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
      return;
    }

    if (segment === "蟠木") {
      nodes.push(
        <AnnotationTooltip
          annotation="海神木扶桑：一些学者认为蟠木即扶桑，位于东海，是神话中的日出之地。"
          key={`panmu-${index}`}
        >
          <span className="annotation-term">
            <ruby className="pinyin">
              蟠<rt>pán</rt>
            </ruby>
            木
          </span>
        </AnnotationTooltip>
      );
      return;
    }

    if (segment === "交阯") {
      nodes.push(
        <AnnotationTooltip
          annotation="与“交趾”同义，属同一地名的不同用字。"
          key={`jiaozhi-${index}`}
        >
          <span className="annotation-term">
            交
            <ruby className="pinyin">
              阯<rt>zhǐ</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
      return;
    }

    if (segment === "嫘祖") {
      nodes.push(
        <AnnotationTooltip
          annotation="嫘祖是黄帝的元妃，也是传说中养蚕缫丝的发明者，被尊为“先蚕娘娘”。"
          key={`leizu-${index}`}
        >
          <span className="annotation-term">
            <ruby className="pinyin">
              嫘<rt>léi</rt>
            </ruby>
            祖
          </span>
        </AnnotationTooltip>
      );
      return;
    }

    if (segment === "玄嚣") {
      nodes.push(
        <AnnotationTooltip
          annotation="玄嚣（少昊）是华夏文明的重要奠基人，作为黄帝长子和五帝之一，他以独特的鸟图腾文化和“鸟官”制度闻名，对东夷部落的融合与发展影响深远。"
          key={`xuanxiao-${index}`}
        >
          <span className="annotation-term">
            玄
            <ruby className="pinyin">
              嚣<rt>xiāo</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
      return;
    }

    if (segment === "颛顼") {
      nodes.push(
        <AnnotationTooltip
          annotation="颛顼是中国上古时期的重要部落联盟首领，位列“五帝”之一，是黄帝的孙子，昌意的儿子。他因辅佐少昊有功，被封于高阳，故号“高阳氏”。少昊去世后，颛顼打败共工氏，继位成为部落联盟首领。"
          key={`zhuanxu-${index}`}
        >
          <span className="annotation-term">
            <ruby className="pinyin">
              颛<rt>zhuān</rt>
            </ruby>
            <ruby className="pinyin">
              顼<rt>xū</rt>
            </ruby>
          </span>
        </AnnotationTooltip>
      );
      return;
    }

    nodes.push(...annotateCharacters(segment));
  });

  return nodes;
};

const renderVolumeLine = (line: string) => {
  if (!line) {
    return "\u00a0";
  }

  const phrase = "幼而徇齐";
  const index = line.indexOf(phrase);
  if (index === -1) {
    return annotatePinyin(line);
  }

  const before = line.slice(0, index);
  const after = line.slice(index + phrase.length);

  return (
    <>
      {annotatePinyin(before)}幼而
      <AnnotationTooltip annotation="形容一个人思维敏捷、反应迅速，非常聪明。">
        <span className="annotation-term">
          <ruby className="pinyin">
            徇<rt>xùn</rt>
          </ruby>
          齐
        </span>
      </AnnotationTooltip>
      {annotatePinyin(after)}
    </>
  );
};

export default function JuanOnePage() {
  return (
    <main className="main-content">
      <section className="volume-panel">
        <div className="volume-title">{shijiVolumeOneTitle}</div>
        <div className="volume-text">
          {shijiVolumeOneLines.map((line, index) => (
            <div
              className={`volume-line${
                line.trim() === "五帝本纪第一" ? " volume-line-title" : ""
              }`}
              key={`${index}-${line}`}
            >
              {renderVolumeLine(line)}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
