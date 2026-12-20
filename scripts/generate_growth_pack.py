#!/usr/bin/env python3
"""Generates original, MIT-licensed Growth Lab SVG assets and packages them into
public/assets/growth-lab-animation-pack.zip with README.md and LICENSE.md.
Zero third-party restricted assets are included.
"""

import os
import zipfile

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_ROOT = os.path.join(BASE_DIR, "public", "assets")

DIRS = {
    "animations": os.path.join(ASSETS_ROOT, "animations"),
    "stickers": os.path.join(ASSETS_ROOT, "stickers"),
    "illustrations": os.path.join(ASSETS_ROOT, "illustrations"),
    "characters": os.path.join(ASSETS_ROOT, "characters"),
    "icons": os.path.join(ASSETS_ROOT, "icons"),
}

for d in DIRS.values():
    os.makedirs(d, exist_ok=True)

REDUCED_MOTION = """
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
"""

def svg(viewbox: str, title: str, css: str, body: str) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" aria-label="{title}" fill="none">
  <title>{title}</title>
  <style>{css}{REDUCED_MOTION}</style>
  {body}
</svg>
"""

ANIMATIONS = {
    "floating-growth-arrow.svg": svg(
        "0 0 80 80",
        "Floating growth arrow",
        "@keyframes rise{0%,100%{transform:translateY(3px)}50%{transform:translateY(-4px)}} .a{animation:rise 2.8s ease-in-out infinite}",
        """<rect x="6" y="6" width="68" height="68" rx="14" fill="#DCECE2" stroke="#20231F" stroke-width="1.75"/>
        <g class="a">
          <path d="M22 52L36 38L46 46L58 26" stroke="#173F35" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M48 26H58V36" stroke="#173F35" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="58" cy="26" r="4" fill="#D7ED91" stroke="#20231F" stroke-width="1.5"/>
        </g>"""
    ),
    "animated-bar-chart.svg": svg(
        "0 0 96 72",
        "Animated bar chart",
        "@keyframes b1{0%,100%{transform:scaleY(.72)}50%{transform:scaleY(1)}} @keyframes b2{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.78)}} .bar{transform-origin:bottom center} .b1{animation:b1 2.6s ease-in-out infinite} .b2{animation:b2 2.6s ease-in-out infinite}",
        """<rect x="4" y="4" width="88" height="64" rx="10" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75"/>
        <path d="M16 56H80" stroke="#20231F" stroke-width="1.75" stroke-linecap="round"/>
        <rect class="bar b1" x="20" y="36" width="11" height="20" rx="2.5" fill="#DCECE2" stroke="#20231F" stroke-width="1.5"/>
        <rect class="bar b2" x="35" y="28" width="11" height="28" rx="2.5" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/>
        <rect class="bar b1" x="50" y="20" width="11" height="36" rx="2.5" fill="#D7ED91" stroke="#20231F" stroke-width="1.5"/>
        <rect class="bar b2" x="65" y="14" width="11" height="42" rx="2.5" fill="#173F35" stroke="#20231F" stroke-width="1.5"/>"""
    ),
    "animated-line-graph.svg": svg(
        "0 0 112 72",
        "Animated line graph",
        "@keyframes draw{0%{stroke-dashoffset:120}50%,100%{stroke-dashoffset:0}} .ln{stroke-dasharray:120;animation:draw 3.2s ease-in-out infinite}",
        """<rect x="4" y="4" width="104" height="64" rx="10" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75"/>
        <path d="M14 54H98M14 40H98M14 26H98" stroke="#DAD4C4" stroke-width="1" stroke-dasharray="3 3"/>
        <path class="ln" d="M16 50L34 44L52 38L70 28L94 18" stroke="#1D56B8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="16" cy="50" r="3.5" fill="#FAF8F2" stroke="#20231F" stroke-width="1.5"/>
        <circle cx="52" cy="38" r="3.5" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/>
        <circle cx="94" cy="18" r="4" fill="#D7ED91" stroke="#173F35" stroke-width="1.75"/>"""
    ),
    "growth-rocket.svg": svg(
        "0 0 80 80",
        "Growth rocket",
        "@keyframes hover{0%,100%{transform:translateY(2px)}50%{transform:translateY(-3px)}} @keyframes fl{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.28)}} .rk{animation:hover 2.4s ease-in-out infinite;transform-origin:center} .flame{animation:fl .5s ease-in-out infinite;transform-origin:40px 58px}",
        """<g class="rk">
          <path d="M40 12C48 22 52 34 52 48H28C28 34 32 22 40 12Z" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>
          <path d="M35 19H45" stroke="#173F35" stroke-width="2" stroke-linecap="round"/>
          <circle cx="40" cy="32" r="6" fill="#D7ED91" stroke="#20231F" stroke-width="1.75"/>
          <path d="M28 40L20 52L28 48V40Z" fill="#173F35" stroke="#20231F" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M52 40L60 52L52 48V40Z" fill="#173F35" stroke="#20231F" stroke-width="1.5" stroke-linejoin="round"/>
          <rect x="33" y="48" width="14" height="5" rx="1.5" fill="#20231F"/>
          <path class="flame" d="M36 53L40 67L44 53H36Z" fill="#F5D66E" stroke="#C85A32" stroke-width="1.5" stroke-linejoin="round"/>
        </g>"""
    ),
    "retention-loop.svg": svg(
        "0 0 88 88",
        "Retention loop",
        "@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} .ring{animation:spin 14s linear infinite;transform-origin:44px 44px}",
        """<circle cx="44" cy="44" r="34" fill="#FAF8F2" stroke="#DAD4C4" stroke-width="1.5"/>
        <g class="ring">
          <path d="M44 18A26 26 0 0 1 68 34" stroke="#173F35" stroke-width="3" stroke-linecap="round"/>
          <path d="M68 54A26 26 0 0 1 24 58" stroke="#1D56B8" stroke-width="3" stroke-linecap="round"/>
          <path d="M18 44A26 26 0 0 1 36 19" stroke="#C85A32" stroke-width="3" stroke-linecap="round"/>
          <circle cx="44" cy="18" r="4.5" fill="#D7ED91" stroke="#20231F" stroke-width="1.5"/>
          <circle cx="68" cy="54" r="4.5" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/>
          <circle cx="18" cy="44" r="4.5" fill="#DCECE2" stroke="#20231F" stroke-width="1.5"/>
        </g>
        <text x="44" y="48" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#20231F">LOOP</text>"""
    ),
    "conversion-funnel.svg": svg(
        "0 0 96 80",
        "Conversion funnel",
        "@keyframes drop{0%{transform:translateY(-4px);opacity:0}50%{opacity:1}100%{transform:translateY(10px);opacity:0}} .p{animation:drop 2.2s ease-in-out infinite}",
        """<path d="M14 14H82L58 44V64L38 68V44L14 14Z" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>
        <path d="M23 25H73" stroke="#1D56B8" stroke-width="4" stroke-linecap="round"/>
        <path d="M32 36H64" stroke="#173F35" stroke-width="4" stroke-linecap="round"/>
        <circle class="p" cx="48" cy="56" r="4" fill="#D7ED91" stroke="#20231F" stroke-width="1.5"/>"""
    ),
    "drafting-rail-pulse.svg": svg(
        "0 0 360 32",
        "Calibrated drafting rail pulse",
        "@keyframes railPulse{0%{transform:translateX(0)}100%{transform:translateX(290px)}} @keyframes ringPing{0%,100%{transform:scale(1);opacity:.65}50%{transform:scale(1.65);opacity:.15}} .rp{animation:railPulse 5.2s ease-in-out infinite alternate} .pg{animation:ringPing 2.2s ease-in-out infinite;transform-origin:34px 16px}",
        """<line x1="20" y1="16" x2="340" y2="16" stroke="#DAD4C4" stroke-width="1.75" stroke-linecap="round"/>
        <path d="M34 12V20M92 12V20M150 12V20M208 12V20M266 12V20M324 12V20" stroke="#173F35" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="34" cy="16" r="4.5" fill="#173F35"/>
        <circle cx="92" cy="16" r="4.5" fill="#FAF8F2" stroke="#173F35" stroke-width="1.75"/>
        <circle cx="150" cy="16" r="4.5" fill="#FAF8F2" stroke="#173F35" stroke-width="1.75"/>
        <circle cx="208" cy="16" r="4.5" fill="#FAF8F2" stroke="#173F35" stroke-width="1.75"/>
        <circle cx="266" cy="16" r="4.5" fill="#FAF8F2" stroke="#173F35" stroke-width="1.75"/>
        <circle cx="324" cy="16" r="4.5" fill="#FAF8F2" stroke="#173F35" stroke-width="1.75"/>
        <g class="rp"><circle class="pg" cx="34" cy="16" r="7" fill="#D7ED91"/><circle cx="34" cy="16" r="4.5" fill="#D7ED91" stroke="#173F35" stroke-width="1.75"/></g>"""
    ),
    "funnel-cascade-flow.svg": svg(
        "0 0 240 120",
        "Cascading conversion funnel flow",
        "@keyframes fall{0%{transform:translateY(-8px);opacity:0}20%,80%{opacity:1}100%{transform:translateY(86px);opacity:0}} .d1{animation:fall 3.2s linear infinite} .d2{animation:fall 3.2s linear 1.05s infinite} .d3{animation:fall 3.2s linear 2.1s infinite}",
        """<rect x="10" y="10" width="220" height="100" rx="12" fill="#173F35" stroke="#20231F" stroke-width="1.75"/>
        <path d="M28 24H212L186 48H54L28 24Z" fill="#DCECE2" fill-opacity="0.22" stroke="#D7ED91" stroke-width="1.25"/>
        <path d="M54 50H186L164 74H76L54 50Z" fill="#D7ED91" fill-opacity="0.2" stroke="#D7ED91" stroke-width="1.25"/>
        <path d="M76 76H164L148 98H92L76 76Z" fill="#F5D66E" fill-opacity="0.26" stroke="#F5D66E" stroke-width="1.25"/>
        <circle class="d1" cx="98" cy="22" r="3.5" fill="#D7ED91"/>
        <circle class="d2" cx="122" cy="22" r="3.5" fill="#FAF8F2"/>
        <circle class="d3" cx="142" cy="22" r="3.5" fill="#F5D66E"/>"""
    ),
    "network-signal-edge.svg": svg(
        "0 0 180 48",
        "Network graph signal edge",
        "@keyframes flow{0%{transform:translateX(0);opacity:0}18%,82%{opacity:1}100%{transform:translateX(124px);opacity:0}} @keyframes dash{to{stroke-dashoffset:-24}} .ln{stroke-dasharray:6 6;animation:dash 2.2s linear infinite} .sg{animation:flow 2.8s cubic-bezier(.33,1,.68,1) infinite}",
        """<path class="ln" d="M28 24C68 8, 112 40, 152 24" stroke="#1D56B8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="28" cy="24" r="7" fill="#E6EEF9" stroke="#1D56B8" stroke-width="1.75"/>
        <circle cx="152" cy="24" r="7" fill="#1D56B8" stroke="#20231F" stroke-width="1.75"/>
        <circle class="sg" cx="28" cy="24" r="4" fill="#D7ED91" stroke="#173F35" stroke-width="1.5"/>"""
    ),
    "orbiting-data-points.svg": svg(
        "0 0 88 88",
        "Orbiting data points",
        "@keyframes orb{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} .o{animation:orb 10s linear infinite;transform-origin:44px 44px}",
        """<ellipse cx="44" cy="44" rx="32" ry="14" transform="rotate(-18 44 44)" stroke="#DAD4C4" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="44" cy="44" r="10" fill="#173F35" stroke="#20231F" stroke-width="1.75"/>
        <circle cx="44" cy="44" r="3.5" fill="#D7ED91"/>
        <g class="o">
          <circle cx="44" cy="14" r="4.5" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/>
          <circle cx="74" cy="44" r="3.5" fill="#1D56B8" stroke="#20231F" stroke-width="1.5"/>
          <circle cx="24" cy="68" r="4" fill="#F1A58C" stroke="#20231F" stroke-width="1.5"/>
        </g>"""
    ),
    "animated-checkmark.svg": svg(
        "0 0 64 64",
        "Animated checkmark",
        "@keyframes ck{0%{stroke-dashoffset:36}60%,100%{stroke-dashoffset:0}} .c{stroke-dasharray:36;animation:ck 2s ease-out infinite}",
        """<circle cx="32" cy="32" r="24" fill="#D7ED91" stroke="#20231F" stroke-width="1.75"/>
        <path class="c" d="M21 33L29 41L44 24" stroke="#173F35" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>"""
    ),
    "data-particles.svg": svg(
        "0 0 120 64",
        "Flowing data particles",
        "@keyframes flow{0%{transform:translateX(-12px);opacity:0}25%,75%{opacity:1}100%{transform:translateX(84px);opacity:0}} .d1{animation:flow 2.8s linear infinite} .d2{animation:flow 2.8s linear .9s infinite} .d3{animation:flow 2.8s linear 1.8s infinite}",
        """<path d="M12 22H108M12 32H108M12 42H108" stroke="#DAD4C4" stroke-width="1" stroke-dasharray="3 3"/>
        <circle class="d1" cx="22" cy="22" r="4" fill="#173F35"/>
        <circle class="d2" cx="22" cy="32" r="4" fill="#1D56B8"/>
        <circle class="d3" cx="22" cy="42" r="4" fill="#C85A32"/>"""
    ),
}

STICKERS = {
    "floating-sticky-note.svg": svg(
        "0 0 128 84",
        "Floating sticky note",
        "@keyframes bob{0%,100%{transform:rotate(-2deg) translateY(0)}50%{transform:rotate(-1deg) translateY(-2px)}} .s{animation:bob 4s ease-in-out infinite;transform-origin:center}",
        """<g class="s">
          <rect x="8" y="14" width="112" height="60" rx="6" fill="#F5D66E" stroke="#20231F" stroke-width="1.75"/>
          <rect x="46" y="7" width="36" height="12" rx="3" fill="#FAF8F2" stroke="#20231F" stroke-width="1.25"/>
          <text x="20" y="39" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#4A3500">HYPOTHESIS</text>
          <text x="20" y="55" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#20231F">Measure margin,</text>
          <text x="20" y="67" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#20231F">not clicks alone.</text>
        </g>"""
    ),
    "animated-idea-bubble.svg": svg(
        "0 0 112 68",
        "Animated idea bubble",
        "@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}} .dot1{animation:pulse 1.5s infinite} .dot2{animation:pulse 1.5s .3s infinite} .dot3{animation:pulse 1.5s .6s infinite}",
        """<rect x="8" y="8" width="96" height="42" rx="18" fill="#E6EEF9" stroke="#20231F" stroke-width="1.75"/>
        <path d="M30 50L22 60L42 50" fill="#E6EEF9" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>
        <circle class="dot1" cx="40" cy="29" r="4" fill="#1D56B8"/>
        <circle class="dot2" cx="56" cy="29" r="4" fill="#1D56B8"/>
        <circle class="dot3" cx="72" cy="29" r="4" fill="#1D56B8"/>"""
    ),
    "hypothesis-stamp.svg": svg(
        "0 0 132 48",
        "Hypothesis stamp badge",
        "",
        """<rect x="4" y="6" width="124" height="36" rx="8" fill="#FCECE6" stroke="#9E3E26" stroke-width="1.75" stroke-dasharray="5 3"/>
        <text x="66" y="29" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#9E3E26" letter-spacing="0.06em">PROPOSED SPEC</text>"""
    ),
    "margin-check-badge.svg": svg(
        "0 0 132 48",
        "Margin check sticker",
        "",
        """<rect x="4" y="6" width="124" height="36" rx="18" fill="#D7ED91" stroke="#20231F" stroke-width="1.75"/>
        <circle cx="24" cy="24" r="6" fill="#173F35"/>
        <path d="M21 24L23.5 26.5L27.5 21.5" stroke="#D7ED91" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="74" y="28" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#173F35">MARGIN FIRST</text>"""
    ),
}

ICONS = {
    "experiment-flask.svg": svg(
        "0 0 64 64",
        "Experiment flask",
        "@keyframes bub{0%,100%{transform:translateY(0);opacity:.7}50%{transform:translateY(-6px);opacity:1}} .b{animation:bub 2.2s ease-in-out infinite} .b2{animation:bub 2.2s ease-in-out .7s infinite}",
        """<path d="M25 10H39M27 10V24L13 48C11.5 50.6 13.4 54 16.5 54H47.5C50.6 54 52.5 50.6 51 48L37 24V10" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>
        <path d="M18.5 39H45.5L50.5 48C51.6 50 50.2 52.5 47.8 52.5H16.2C13.8 52.5 12.4 50 13.5 48L18.5 39Z" fill="#D7ED91"/>
        <circle class="b" cx="27" cy="46" r="2.5" fill="#173F35"/>
        <circle class="b2" cx="37" cy="44" r="3" fill="#173F35"/>"""
    ),
    "analytics-magnifier.svg": svg(
        "0 0 64 64",
        "Analytics magnifying glass",
        "@keyframes scan{0%,100%{transform:translate(-2px,-1px)}50%{transform:translate(2px,1px)}} .sc{animation:scan 3s ease-in-out infinite}",
        """<g class="sc">
          <circle cx="28" cy="27" r="16" fill="#DCECE2" stroke="#20231F" stroke-width="2"/>
          <path d="M20 32L25 27L29 30L35 22" stroke="#173F35" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M40 39L52 51" stroke="#20231F" stroke-width="4" stroke-linecap="round"/>
        </g>"""
    ),
    "floating-lightbulb.svg": svg(
        "0 0 64 64",
        "Floating light bulb",
        "@keyframes glow{0%,100%{opacity:.45}50%{opacity:1}} .ray{animation:glow 2s ease-in-out infinite}",
        """<path class="ray" d="M32 6V11M12 16L16 20M52 16L48 20" stroke="#C85A32" stroke-width="2" stroke-linecap="round"/>
        <path d="M32 14C22.6 14 15 21.6 15 31C15 37.3 18.4 42.8 23.5 45.7V50H40.5V45.7C45.6 42.8 49 37.3 49 31C49 21.6 41.4 14 32 14Z" fill="#F5D66E" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>
        <path d="M25 54H39M27 58H37" stroke="#20231F" stroke-width="2" stroke-linecap="round"/>"""
    ),
    "user-acquisition.svg": svg(
        "0 0 64 64",
        "User acquisition icon",
        "",
        """<circle cx="28" cy="24" r="9" fill="#E6EEF9" stroke="#20231F" stroke-width="1.75"/>
        <path d="M13 50C13 41.7 19.7 36 28 36C36.3 36 43 41.7 43 50" fill="#E6EEF9" stroke="#20231F" stroke-width="1.75" stroke-linecap="round"/>
        <circle cx="48" cy="22" r="9" fill="#D7ED91" stroke="#20231F" stroke-width="1.75"/>
        <path d="M48 18V26M44 22H52" stroke="#173F35" stroke-width="2" stroke-linecap="round"/>"""
    ),
    "animated-target.svg": svg(
        "0 0 64 64",
        "Animated target",
        "@keyframes ping{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}} .ctr{animation:ping 2s ease-in-out infinite;transform-origin:32px 32px}",
        """<circle cx="32" cy="32" r="24" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75"/>
        <circle cx="32" cy="32" r="15" fill="#FCECE6" stroke="#C85A32" stroke-width="1.75"/>
        <circle class="ctr" cx="32" cy="32" r="6" fill="#173F35"/>"""
    ),
    "cursor-indicator.svg": svg(
        "0 0 64 64",
        "Interactive cursor indicator",
        "@keyframes click{0%,100%{transform:scale(1)}50%{transform:scale(.9)}} .cu{animation:click 2s ease-in-out infinite;transform-origin:24px 20px}",
        """<circle cx="24" cy="20" r="10" stroke="#1D56B8" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path class="cu" d="M22 18L44 29L33 33L29 44L22 18Z" fill="#D7ED91" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>"""
    ),
}

ILLUSTRATIONS = {
    "research-desk-scene.svg": svg(
        "0 0 360 180",
        "Growth research bench illustration",
        "",
        """<rect x="8" y="8" width="344" height="164" rx="14" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75"/>
        <path d="M28 136H332" stroke="#20231F" stroke-width="2" stroke-linecap="round"/>
        <rect x="44" y="42" width="132" height="82" rx="8" fill="#EBE6D7" stroke="#20231F" stroke-width="1.5"/>
        <rect x="56" y="54" width="108" height="10" rx="3" fill="#173F35"/>
        <rect x="56" y="72" width="76" height="8" rx="3" fill="#D7ED91"/>
        <rect x="56" y="88" width="92" height="8" rx="3" fill="#FAF8F2" stroke="#20231F" stroke-width="1"/>
        <rect x="56" y="102" width="60" height="8" rx="3" fill="#F1A58C"/>
        <rect x="200" y="34" width="116" height="90" rx="8" fill="#E6EEF9" stroke="#20231F" stroke-width="1.5"/>
        <path d="M216 106L238 90L260 94L284 68L302 58" stroke="#1D56B8" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="302" cy="58" r="5" fill="#D7ED91" stroke="#20231F" stroke-width="1.5"/>"""
    ),
    "network-effect-map.svg": svg(
        "0 0 360 180",
        "Network effect map illustration",
        "",
        """<rect x="8" y="8" width="344" height="164" rx="14" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75"/>
        <path d="M88 90L180 46L272 90L180 134Z" stroke="#1D56B8" stroke-width="1.75" stroke-dasharray="5 4"/>
        <path d="M88 90H272M180 46V134" stroke="#DAD4C4" stroke-width="1.5"/>
        <circle cx="180" cy="90" r="24" fill="#173F35" stroke="#20231F" stroke-width="1.75"/>
        <text x="180" y="94" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#D7ED91">LOOP</text>
        <circle cx="88" cy="90" r="14" fill="#E6EEF9" stroke="#1D56B8" stroke-width="1.75"/>
        <circle cx="272" cy="90" r="14" fill="#DCECE2" stroke="#173F35" stroke-width="1.75"/>
        <circle cx="180" cy="46" r="14" fill="#F5D66E" stroke="#20231F" stroke-width="1.75"/>
        <circle cx="180" cy="134" r="14" fill="#FCECE6" stroke="#9E3E26" stroke-width="1.75"/>"""
    ),
    "experiment-ab-bench.svg": svg(
        "0 0 360 180",
        "Experiment A/B comparison illustration",
        "",
        """<rect x="8" y="8" width="344" height="164" rx="14" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75"/>
        <rect x="28" y="28" width="138" height="124" rx="10" fill="#EBE6D7" stroke="#20231F" stroke-width="1.5"/>
        <text x="44" y="52" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#565A52">CONTROL (A)</text>
        <rect x="44" y="66" width="106" height="12" rx="4" fill="#FAF8F2" stroke="#DAD4C4"/>
        <rect x="44" y="86" width="84" height="12" rx="4" fill="#FAF8F2" stroke="#DAD4C4"/>
        <rect x="44" y="106" width="96" height="24" rx="6" fill="#FAF8F2" stroke="#20231F" stroke-width="1.25"/>
        <rect x="194" y="28" width="138" height="124" rx="10" fill="#DCECE2" stroke="#173F35" stroke-width="1.75"/>
        <text x="210" y="52" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#173F35">VARIANT (B)</text>
        <rect x="210" y="66" width="106" height="18" rx="5" fill="#D7ED91" stroke="#173F35" stroke-width="1.25"/>
        <rect x="210" y="92" width="106" height="12" rx="4" fill="#FAF8F2" stroke="#173F35" stroke-opacity="0.35"/>
        <rect x="210" y="112" width="106" height="20" rx="6" fill="#173F35"/>"""
    ),
}

def pip_svg(pose: str, prop: str, eye_dx: int = 0, eye_dy: int = 0, antenna_color: str = "#D7ED91") -> str:
    return svg(
        "0 0 112 112",
        f"Pip Growth Lab Assistant — {pose}",
        "@keyframes blink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(0.1)}} @keyframes nod{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}} .pip-head{animation:nod 3.6s ease-in-out infinite} .pip-eye{animation:blink 4.5s infinite;transform-origin:center}",
        f"""<g class="pip-head">
          <line x1="56" y1="22" x2="56" y2="12" stroke="#20231F" stroke-width="2" stroke-linecap="round"/>
          <circle cx="56" cy="10" r="5" fill="{antenna_color}" stroke="#20231F" stroke-width="1.75"/>
          <rect x="24" y="24" width="64" height="50" rx="14" fill="#FAF8F2" stroke="#20231F" stroke-width="2"/>
          <rect x="31" y="31" width="50" height="28" rx="8" fill="#173F35" stroke="#20231F" stroke-width="1.5"/>
          <circle class="pip-eye" cx="{45+eye_dx}" cy="{45+eye_dy}" r="4.5" fill="#D7ED91"/>
          <circle class="pip-eye" cx="{67+eye_dx}" cy="{45+eye_dy}" r="5.5" fill="#D7ED91" stroke="#F5F2E9" stroke-width="1.5"/>
          <rect x="44" y="64" width="24" height="4" rx="2" fill="#DAD4C4"/>
          <rect x="18" y="42" width="6" height="14" rx="3" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/>
          <rect x="88" y="42" width="6" height="14" rx="3" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/>
        </g>
        <path d="M38 74H74L79 98H33L38 74Z" fill="#EBE6D7" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/>
        <circle cx="56" cy="86" r="4.5" fill="#173F35"/>
        {prop}"""
    )

CHARACTERS = {
    "pip-welcome.svg": pip_svg("welcome", '<path d="M84 72L98 58" stroke="#20231F" stroke-width="2.2" stroke-linecap="round"/><circle cx="100" cy="56" r="4" fill="#D7ED91" stroke="#20231F" stroke-width="1.5"/>', 0, 0, "#D7ED91"),
    "pip-observing.svg": pip_svg("observing", '<circle cx="88" cy="70" r="8" fill="#DCECE2" stroke="#20231F" stroke-width="1.75"/><path d="M94 76L102 84" stroke="#20231F" stroke-width="2.5" stroke-linecap="round"/>', 2, 1, "#F5D66E"),
    "pip-aha.svg": pip_svg("aha", '<circle cx="91" cy="24" r="7" fill="#F5D66E" stroke="#20231F" stroke-width="1.5"/><path d="M91 12V15M101 24H104M98 16L100 14" stroke="#C85A32" stroke-width="1.75" stroke-linecap="round"/>', 1, -2, "#F5D66E"),
    "pip-pointing.svg": pip_svg("pointing", '<path d="M80 82H101M95 76L101 82L95 88" stroke="#1D56B8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>', 3, 0, "#1D56B8"),
    "pip-celebrating.svg": pip_svg("celebrating", '<path d="M22 22L28 30M90 22L84 30" stroke="#C85A32" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="18" r="3" fill="#D7ED91" stroke="#20231F" stroke-width="1"/><circle cx="94" cy="18" r="3" fill="#F5D66E" stroke="#20231F" stroke-width="1"/>', 0, -2, "#D7ED91"),
    "pip-signoff.svg": pip_svg("signoff", '<rect x="14" y="76" width="22" height="18" rx="3" fill="#FAF8F2" stroke="#20231F" stroke-width="1.5"/><path d="M18 82H32M18 87H28" stroke="#173F35" stroke-width="1.5" stroke-linecap="round"/>', -1, 0, "#F1A58C"),
    "pip-thinking.svg": pip_svg("thinking", '<circle cx="88" cy="26" r="2.5" fill="#1D56B8" opacity="0.55"/><circle cx="95" cy="19" r="3.5" fill="#1D56B8" opacity="0.78"/><circle cx="102" cy="11" r="4.5" fill="#F5D66E" stroke="#20231F" stroke-width="1.25"/><path d="M26 78L38 68" stroke="#20231F" stroke-width="2.2" stroke-linecap="round"/>', 1, -2, "#F5D66E"),
    "pip-researching.svg": pip_svg("researching", '<rect x="14" y="76" width="20" height="22" rx="3" fill="#FAF8F2" stroke="#20231F" stroke-width="1.5"/><path d="M18 83H30M18 89H27" stroke="#1D56B8" stroke-width="1.5" stroke-linecap="round"/><circle cx="90" cy="68" r="9" fill="#E6EEF9" stroke="#1D56B8" stroke-width="2"/><path d="M96 75L104 83" stroke="#20231F" stroke-width="2.4" stroke-linecap="round"/>', 2, 1, "#1D56B8"),
    "pip-experimenting.svg": pip_svg("experimenting", '<path d="M84 64H96L102 88C103 91 101 94 98 94H82C79 94 77 91 78 88L84 64Z" fill="#FAF8F2" stroke="#20231F" stroke-width="1.75" stroke-linejoin="round"/><path d="M81 82H99L100 88C101 90 99 92 97 92H83C81 92 79 90 80 88L81 82Z" fill="#D7ED91"/><path d="M86 58V64M94 58V64" stroke="#20231F" stroke-width="1.75" stroke-linecap="round"/><circle cx="88" cy="54" r="2.2" fill="#D7ED91" stroke="#173F35" stroke-width="1"/><circle cx="94" cy="49" r="1.8" fill="#F5D66E" stroke="#20231F" stroke-width="1"/>', 2, 0, "#D7ED91"),
}

def write_pack() -> None:
    groups = [
        ("animations", ANIMATIONS),
        ("stickers", STICKERS),
        ("icons", ICONS),
        ("illustrations", ILLUSTRATIONS),
        ("characters", CHARACTERS),
    ]
    total = 0
    for folder, mapping in groups:
        for name, content in mapping.items():
            path = os.path.join(DIRS[folder], name)
            with open(path, "w", encoding="utf-8") as f:
                f.write(content)
            total += 1
    print(f"Generated {total} original SVG assets across 5 folders.")

    zip_path = os.path.join(ASSETS_ROOT, "growth-lab-animation-pack.zip")
    readme = """# The Growth Lab Animation Pack (v2.0 — Signature Edition)

An original, lightweight, CSS-animated SVG asset pack created for **The Growth Lab** by Omprakash Rahangdale.

## Included Directories (34 Original SVGs)
- `animations/` (12) — Growth arrow, bar chart, line graph, rocket, retention loop, conversion funnel, orbiting data points, checkmark, data particles, drafting rail pulse, funnel cascade flow, network signal edge.
- `stickers/` (4) — Sticky note, idea bubble, proposed spec stamp, margin check badge.
- `icons/` (6) — Experiment flask, analytics magnifier, floating lightbulb, user acquisition, target, cursor indicator.
- `illustrations/` (3) — Research desk scene, network effect map, A/B experiment bench.
- `characters/` (9) — **Pip** Growth Lab Desk Assistant (9 poses: welcome, observing, thinking, researching, pointing, experimenting, aha, celebrating, signoff).

## Usage & Accessibility
- All SVGs embed pure CSS keyframes wrapped with `@media (prefers-reduced-motion: reduce)`.
- Use directly with `<img src="..." alt="..." />` or inline SVG for full theme customization.
- Zero external CDN dependencies and zero runtime JavaScript required.

## License
Released under the MIT License (see `LICENSE.md`). Original author work — free for personal and commercial use, modification, and redistribution with attribution.
"""
    license_md = """# MIT License — Growth Lab Animation Pack

Copyright (c) 2026 Omprakash Rahangdale (The Growth Lab)

Permission is hereby granted, free of charge, to any person obtaining a copy of these original SVG assets and associated documentation files (the "Pack"), to deal in the Pack without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Pack, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Pack.

THE PACK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.

Note: No restricted third-party illustration packs (such as unDraw, Open Doodles, Open Peeps, or Storyset) are included in this archive. UI icons used inside the live portfolio app are from Lucide React (ISC License).
"""

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("README.md", readme)
        zf.writestr("LICENSE.md", license_md)
        for folder, mapping in groups:
            for name in mapping:
                src = os.path.join(DIRS[folder], name)
                zf.write(src, arcname=f"{folder}/{name}")
    size_kb = os.path.getsize(zip_path) / 1024
    print(f"Packaged {zip_path} ({size_kb:.1f} KiB)")


if __name__ == "__main__":
    write_pack()
