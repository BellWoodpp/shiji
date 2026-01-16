"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AnnotationTooltip } from "@/components/annotation-tooltip";
import {
  shijiVolumeOneLines,
  shijiVolumeOneTitle,
} from "./juan/1/content";

const benjiItems = [{ id: "juan-1", label: "本纪第一" }] as const;
type BenjiId = (typeof benjiItems)[number]["id"];

const quickModules = [
  { label: "本纪", count: 12, sigil: "纪" },
  { label: "世家", count: 30, sigil: "家" },
  { label: "列传", count: 70, sigil: "传" },
  { label: "表", count: 10, sigil: "表" },
  { label: "书", count: 8, sigil: "书" },
  { label: "地理", count: 18, sigil: "地" },
  { label: "人物", count: 130, sigil: "人" },
  { label: "词条", count: 260, sigil: "词" },
  { label: "版本", count: 6, sigil: "版" },
  { label: "注释", count: 540, sigil: "注" },
];

const chapterCards = [
  {
    title: "卷目总览",
    desc: "按本纪、世家、列传、书、表五大门类，快速定位章节与版本。",
  },
  {
    title: "人物谱系",
    desc: "提供人物关系、谱系结构与世家传承的可视化索引。",
  },
  {
    title: "地理与时空",
    desc: "结合地名、行程与纪年，构建更易浏览的时空线索。",
  },
  {
    title: "校注汇编",
    desc: "汇集历代注家与现代研究，支持按关键词过滤比对。",
  },
  {
    title: "主题摘录",
    desc: "以治国、战争、礼制、人物等主题整理重要段落。",
  },
  {
    title: "版本对照",
    desc: "对比不同整理本，保留异文与校勘记录。",
  },
];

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

export default function Home() {
  const [isBenjiOpen, setIsBenjiOpen] = useState(false);
  const [activeBenji, setActiveBenji] = useState<BenjiId | null>(null);

  return (
    <div className="shiji-page">
      <aside className="sidebar">
        <div className="logo-card">
          <div className="logo-title">史记</div>
          <div className="logo-title">资料库</div>
          <div className="logo-subtitle">Shiji Codex</div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">目录导航</div>
          <div className="nav-group">
            <Button
              className="nav-item"
              variant="ghost"
              type="button"
              aria-expanded={isBenjiOpen}
              onClick={() => setIsBenjiOpen((prev) => !prev)}
            >
              <span>本纪</span>
              <span className="plus">{isBenjiOpen ? "-" : "+"}</span>
            </Button>
            {isBenjiOpen ? (
              <div className="nav-subgroup">
                {benjiItems.map((item) => (
                  <Button
                    key={item.id}
                    className={`nav-subitem${
                      activeBenji === item.id ? " active" : ""
                    }`}
                    variant="ghost"
                    type="button"
                    onClick={() => setActiveBenji(item.id)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">外部链接</div>
          <div className="link-group">
            <div className="link-pill">数字人文</div>
            <div className="link-pill">图书馆</div>
            <div className="link-pill">研究笔记</div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="status-row">
          <span className="pill">版本 0.1.0 早期预览</span>
          <span className="pill accent">支持项目 · 获取免干扰阅读</span>
        </div>

        <div className="topbar">
          <div className="search-box">
            <input
              className="search-input"
              placeholder="搜索人物、卷目、地名或关键词..."
              aria-label="搜索史记内容"
            />
          </div>
          <button className="options-btn" type="button">
            选项
          </button>
          <div className="lang-switch">
            <span className="lang-label">语言</span>
            <select className="lang-select" defaultValue="zh">
              <option value="zh">中文</option>
              <option value="ja">日本語</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <div className="icon-row">
          {quickModules.map((item) => (
            <div className="mini-card" key={item.label}>
              <div className="mini-badge">{item.sigil}</div>
              <div className="mini-meta">
                <div className="mini-title">{item.label}</div>
                <div className="mini-count">{item.count}</div>
              </div>
            </div>
          ))}
        </div>

        {activeBenji === "juan-1" ? (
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
        ) : null}

        <section className="chapter-grid">
          {chapterCards.map((card) => (
            <div className="chapter-card" key={card.title}>
              <div className="chapter-title">{card.title}</div>
              <div className="chapter-desc">{card.desc}</div>
            </div>
          ))}
        </section>

        <section className="notes-panel">
          <div className="notes-title">近期整理</div>
          <div className="notes-list">
            <div className="note-row">
              <div className="note-title">项羽本纪 · 关键词汇总</div>
              <div className="note-meta">更新于 2 天前</div>
            </div>
            <div className="note-row">
              <div className="note-title">高祖本纪 · 地理路径标注</div>
              <div className="note-meta">更新于 5 天前</div>
            </div>
            <div className="note-row">
              <div className="note-title">货殖列传 · 版本异文比对</div>
              <div className="note-meta">更新于 1 周前</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
