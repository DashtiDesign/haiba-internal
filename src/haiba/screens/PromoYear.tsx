// @ts-nocheck
// Ported 1:1 from the Design canvas board "PromoYear.dc.html". Styles are copied value for value.
import { Fragment } from "react";
import { Link, useNavigate } from "../nav";
import { useHaiba } from "../store";
import Artwork from "../Artwork";
import { useVals } from "../logic/promoyear";

export default function PromoYear() {
  const v: any = useVals();
  const go = useNavigate();
  const hb = useHaiba();
  return (
    <div className="pg-promoyear">
      <div
        style={{
          width: "100%",
          maxWidth: "390px",
          margin: "0 auto",
          minHeight: "100svh",
          boxSizing: "border-box",
          background: "#1E1B2E",
          fontFamily: "Figtree, system-ui, sans-serif",
          color: "#FFFFFF",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-120px",
            top: "-80px",
            width: "360px",
            height: "360px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(108,63,250,0.55) 0%, rgba(108,63,250,0) 70%)",
          }}
        ></span>
        <div className="hb-fixed-bottom hb-cta-dock">
          <div className="hb-fixed-inner">
            <div
              style={{
                position: "absolute",
                left: "0",
                right: "0",
                bottom: "0",
                padding: "30px 16px calc(16px + env(safe-area-inset-bottom, 0px)) 16px",
                background: "linear-gradient(180deg, rgba(30,27,46,0) 0%, #1E1B2E 32%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                gap: "2px",
                zIndex: "5",
              }}
            >
              <button
                onClick={v.reserve}
                className="hb-press"
                style={{
                  font: "inherit",
                  border: "0",
                  cursor: "pointer",
                  textAlign: "center",
                  background: "#C0F402",
                  borderRadius: "999px",
                  padding: "13px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1px",
                  boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
                }}
              >
                <span style={{ color: "#1F2600", fontSize: "17px", fontWeight: "800" }}>
                  {v.ctaMain}
                </span>
                <span style={{ color: "#3D5000", fontSize: "13px", fontWeight: "600" }}>
                  {v.ctaNote}
                </span>
              </button>
              <button
                onClick={v.openExit}
                className="hb-press"
                style={{
                  font: "inherit",
                  border: "0",
                  background: "transparent",
                  cursor: "pointer",
                  color: "#CFC9E0",
                  fontSize: "15px",
                  fontWeight: "600",
                  padding: "14px 32px",
                  minHeight: "48px",
                  alignSelf: "center",
                }}
              >
                {"Not now"}
              </button>
            </div>
          </div>
        </div>
        <div style={{ position: "relative", padding: "14px 16px 200px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <button
              onClick={v.openExit}
              aria-label="Close"
              className="hb-press"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.08)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0",
                cursor: "pointer",
              }}
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18"></path>
              </svg>
            </button>
            <Artwork
              priority
              src="/haiba/logo-lime.svg"
              alt="Haiba"
              style={{ height: "24px", width: "auto", display: "block" }}
            />
            <span style={{ width: "44px" }}></span>
          </div>
          <div
            className="hb-rise"
            style={{
              margin: "30px 4px 0 4px",
              fontSize: "16px",
              fontWeight: "600",
              color: "#CFC9E0",
            }}
          >
            {v.hello}
          </div>
          <h1
            className="hb-rise hb-d1"
            style={{
              margin: "8px 4px 0 4px",
              fontSize: "34px",
              fontWeight: "800",
              letterSpacing: "-0.03em",
              lineHeight: "1.08",
            }}
          >
            {"Pay "}
            {v.price}
            {"."}
            <br />
            <span style={{ color: "#C0F402" }}>
              {"Get "}
              <span className={v.bump}>{v.worth}</span>
              {" back."}
            </span>
          </h1>
          <div
            className="hb-rise hb-d1"
            style={{
              margin: "8px 4px 0 4px",
              fontSize: "14px",
              fontWeight: "600",
              color: "#B9B3CC",
            }}
          >
            {"A year, plus VAT. One payment, no auto renewal."}
          </div>
          <div
            className="hb-rise hb-d2"
            style={{
              marginTop: "20px",
              background: "#2B2740",
              borderRadius: "12px",
              padding: "16px 18px 14px 18px",
            }}
          >
            <label
              htmlFor="hb-visits"
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "8px",
                color: "#FFFFFF",
                fontSize: "16px",
                fontWeight: "700",
              }}
            >
              {"I use Unipal "}
              <span
                className={v.bump}
                style={{ fontSize: "30px", fontWeight: "800", letterSpacing: "-0.02em" }}
              >
                {v.visits}
              </span>{" "}
              {v.times}
              {" a month"}
            </label>
            <input
              id="hb-visits"
              type="range"
              min="1"
              max="12"
              step="1"
              value={v.visits}
              onInput={v.onVisits}
              onChange={v.onVisits}
              className="hb-range"
              style={{ marginTop: "14px", background: v.rangeBg }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12.5px",
                fontWeight: "700",
                color: "#B9B3CC",
                marginTop: "8px",
              }}
            >
              <span>{"1"}</span>
              <span>{"Drag to see your year"}</span>
              <span>{"12"}</span>
            </div>
          </div>
          <div
            className="hb-rise hb-d2"
            style={{
              position: "relative",
              marginTop: "24px",
              background: "#2B2740",
              borderRadius: "12px",
              padding: "20px 20px 4px 20px",
            }}
          >
            <span
              className="hb-pop hb-d3"
              style={{
                position: "absolute",
                right: "14px",
                top: "-14px",
                background: "#C0F402",
                color: "#1F2600",
                fontSize: "15px",
                fontWeight: "800",
                borderRadius: "999px",
                padding: "7px 12px",
                transform: "rotate(6deg)",
                boxShadow: "0 8px 18px rgba(0,0,0,0.25)",
              }}
            >
              {v.free}
            </span>
            <div
              style={{
                fontSize: "13px",
                fontWeight: "800",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#B9B3CC",
              }}
            >
              {"Your Haiba year"}
            </div>
            <div
              style={{
                fontSize: "52px",
                fontWeight: "800",
                letterSpacing: "-0.04em",
                lineHeight: "1",
                marginTop: "10px",
                color: "#C0F402",
              }}
            >
              <span className={v.bump}>{v.worth}</span>
            </div>
            <div
              style={{ fontSize: "16px", fontWeight: "600", color: "#E8E4F4", marginTop: "10px" }}
            >
              {"All for "}
              <span style={{ color: "#FFFFFF", fontWeight: "800" }}>{v.price}</span>
              {" a year. Just "}
              {v.perMonth}
              {" a month."}
            </div>
            <div style={{ marginTop: "16px", borderTop: "1px solid #3A3550" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "44px minmax(0, 1fr) auto",
                  gap: "12px",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "1px solid #3A3550",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    background: "#6C3FFA",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="8" width="18" height="13" rx="2"></rect>
                    <path d="M12 8v13M3 12h18M12 8c-1.5-3-5-3.5-5-1 0 1.5 2 1 5 1zM12 8c1.5-3 5-3.5 5-1 0 1.5-2 1-5 1z"></path>
                  </svg>
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}
                >
                  <span style={{ fontSize: "16px", fontWeight: "700", lineHeight: "1.3" }}>
                    {"12 free gifts"}
                  </span>
                  <span
                    style={{
                      fontSize: "13.5px",
                      fontWeight: "500",
                      color: "#B9B3CC",
                      lineHeight: "1.35",
                    }}
                  >
                    {"1 every month. You pick the shop."}
                  </span>
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    textAlign: "right",
                    color: "#FFFFFF",
                  }}
                >
                  {v.wGifts}
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "44px minmax(0, 1fr) auto",
                  gap: "12px",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "1px solid #3A3550",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    display: "block",
                    background: "#FFFFFF",
                  }}
                >
                  <Artwork
                    src={v.p1Logo}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}
                >
                  <span style={{ fontSize: "16px", fontWeight: "700", lineHeight: "1.3" }}>
                    {v.p1Name}
                  </span>
                  <span
                    style={{
                      fontSize: "13.5px",
                      fontWeight: "500",
                      color: "#B9B3CC",
                      lineHeight: "1.35",
                    }}
                  >
                    {"3 months free"}
                  </span>
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    textAlign: "right",
                    color: "#FFFFFF",
                  }}
                >
                  {v.wP1}
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "44px minmax(0, 1fr) auto",
                  gap: "12px",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "1px solid #3A3550",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    display: "block",
                    background: "#FFFFFF",
                  }}
                >
                  <Artwork
                    src={v.p2Logo}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}
                >
                  <span style={{ fontSize: "16px", fontWeight: "700", lineHeight: "1.3" }}>
                    {v.p2Name}
                  </span>
                  <span
                    style={{
                      fontSize: "13.5px",
                      fontWeight: "500",
                      color: "#B9B3CC",
                      lineHeight: "1.35",
                    }}
                  >
                    {"3 months free"}
                  </span>
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    textAlign: "right",
                    color: "#FFFFFF",
                  }}
                >
                  {v.wP2}
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "44px minmax(0, 1fr) auto",
                  gap: "12px",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "0",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    display: "block",
                    background: "#FFFFFF",
                  }}
                >
                  <Artwork
                    src="/haiba/brands/airalo-mark.svg"
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" }}
                >
                  <span style={{ fontSize: "16px", fontWeight: "700", lineHeight: "1.3" }}>
                    {"Free travel data"}
                  </span>
                  <span
                    style={{
                      fontSize: "13.5px",
                      fontWeight: "500",
                      color: "#B9B3CC",
                      lineHeight: "1.35",
                    }}
                  >
                    {"5GB for your next trip"}
                  </span>
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    textAlign: "right",
                    color: "#FFFFFF",
                  }}
                >
                  {v.wTravel}
                </span>
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: "14px",
              border: "1.5px dashed rgba(192,244,2,0.55)",
              background: "rgba(192,244,2,0.06)",
              borderRadius: "12px",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <span style={{ position: "relative", width: "44px", height: "44px", flex: "none" }}>
              <Artwork
                src="/haiba/coins/coin-34.webp"
                alt=""
                style={{ width: "44px", height: "44px", objectFit: "contain", display: "block" }}
              />
              <span
                style={{
                  position: "absolute",
                  right: "-6px",
                  top: "-6px",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  background: "#C0F402",
                  color: "#1F2600",
                  fontSize: "16px",
                  fontWeight: "800",
                  lineHeight: "1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 0 2px #1E1B2E",
                }}
              >
                {"+"}
              </span>
            </span>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "3px",
                minWidth: "0",
                flex: "1",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#C0F402",
                }}
              >
                {"The cherry on top"}
              </span>
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: "800",
                  lineHeight: "1.25",
                  color: "#FFFFFF",
                }}
              >
                {v.ptsTitle}
              </span>
              <span
                style={{
                  fontSize: "13.5px",
                  fontWeight: "500",
                  color: "#B9B3CC",
                  lineHeight: "1.4",
                }}
              >
                {v.ptsSub}
              </span>
            </span>
            <span
              className={v.bump}
              style={{
                fontSize: "17px",
                fontWeight: "800",
                color: "#C0F402",
                whiteSpace: "nowrap",
              }}
            >
              {v.ptsVal}
            </span>
          </div>
          <div
            className="hb-rise hb-d3"
            style={{
              marginTop: "14px",
              background: "#2B2740",
              borderRadius: "12px",
              padding: "18px 20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "14px",
                fontWeight: "700",
              }}
            >
              <span style={{ color: "#E8E4F4" }}>
                {"You pay "}
                {v.price}
              </span>
              <span style={{ color: "#C0F402" }}>
                {"You get "}
                {v.worth}
              </span>
            </div>
            <div
              style={{
                position: "relative",
                height: "12px",
                marginTop: "10px",
                borderRadius: "999px",
                overflow: "hidden",
                background: "#C0F402",
              }}
            >
              <span
                className="hb-ease"
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  bottom: "0",
                  width: v.payPct,
                  background: "#8F7BFF",
                  borderRight: "2px solid #1E1B2E",
                }}
              ></span>
            </div>
            <div
              style={{ fontSize: "14px", fontWeight: "600", color: "#CFC9E0", marginTop: "12px" }}
            >
              {v.payback}
            </div>
          </div>
          <div
            className="hb-rise hb-d3"
            style={{
              marginTop: "14px",
              background: "#2B2740",
              borderRadius: "12px",
              padding: "18px 20px 14px 20px",
            }}
          >
            <div
              style={{
                fontSize: "17px",
                fontWeight: "800",
                letterSpacing: "-0.01em",
                marginBottom: "12px",
              }}
            >
              {v.stepsTitle}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                paddingBottom: "14px",
              }}
            >
              <span
                style={{
                  width: "30px",
                  height: "30px",
                  flex: "none",
                  borderRadius: "50%",
                  background: "#C0F402",
                  color: "#1F2600",
                  fontSize: "13px",
                  fontWeight: "900",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {"1"}
              </span>
              <span
                style={{
                  flex: "1",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                }}
              >
                <span
                  style={{
                    fontSize: "12.5px",
                    fontWeight: "800",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#C0F402",
                  }}
                >
                  {"Today"}
                </span>
                <span style={{ fontSize: "15px", fontWeight: "700", lineHeight: "1.3" }}>
                  {v.s1Title}
                </span>
              </span>
              <span style={{ fontSize: "18px", fontWeight: "900", whiteSpace: "nowrap" }}>
                {v.s1Amt}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <span
                style={{
                  width: "30px",
                  height: "30px",
                  flex: "none",
                  borderRadius: "50%",
                  background: "#6C3FFA",
                  color: "#FFFFFF",
                  fontSize: "13px",
                  fontWeight: "900",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {"2"}
              </span>
              <span
                style={{
                  flex: "1",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                }}
              >
                <span
                  style={{
                    fontSize: "12.5px",
                    fontWeight: "800",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#B9B3CC",
                  }}
                >
                  {v.s2When}
                </span>
                <span style={{ fontSize: "15px", fontWeight: "700", lineHeight: "1.3" }}>
                  {v.s2Title}
                </span>
              </span>
              <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontSize: "18px", fontWeight: "900", whiteSpace: "nowrap" }}>
                  {v.s2Amt}
                </span>
                <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#B9B3CC" }}>
                  {v.s2Sub}
                </span>
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "14px",
                paddingTop: "12px",
                borderTop: "1px solid #3A3550",
                color: "#C0F402",
                fontSize: "13.5px",
                fontWeight: "700",
              }}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path>
                <path d="M9 12l2 2 4-4"></path>
              </svg>
              {v.refundLine}
            </div>
          </div>
        </div>
        {v.exitOpen ? (
          <>
            <div
              className="hb-fade"
              style={{
                position: "fixed",
                inset: "0",
                background: "rgba(20,16,40,0.55)",
                zIndex: "50",
                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <div
                className="hb-up"
                role="dialog"
                aria-label="Before you go"
                style={{
                  position: "relative",
                  width: "100%",
                  boxSizing: "border-box",
                  background: "#FFFFFF",
                  color: "#1E1B2E",
                  borderRadius: "14px 14px 0 0",
                  padding: "24px 20px 16px 20px",
                }}
              >
                <Artwork
                  className="hb-peek"
                  src="/haiba/birds/04-peek.png"
                  alt=""
                  style={{
                    position: "absolute",
                    right: "0",
                    top: "-104px",
                    height: "150px",
                    width: "auto",
                    display: "block",
                  }}
                />
                <span
                  style={{ position: "relative", width: "64px", height: "64px", display: "block" }}
                >
                  {v.exitHasLogo ? (
                    <>
                      <Artwork
                        src={v.exitLogo}
                        alt={v.exitShop}
                        style={{
                          width: "64px",
                          height: "64px",
                          boxSizing: "border-box",
                          padding: v.exitLogoPad,
                          borderRadius: "16px",
                          objectFit: "contain",
                          display: "block",
                          background: v.exitLogoBg,
                          boxShadow: "0 0 0 1px #ECE8F5, 0 10px 20px rgba(76,52,140,0.14)",
                        }}
                      />
                    </>
                  ) : null}
                  {v.exitNoLogo ? (
                    <>
                      <span
                        style={{
                          width: "64px",
                          height: "64px",
                          borderRadius: "16px",
                          display: "block",
                          background: "#F0EBFF",
                        }}
                      ></span>
                    </>
                  ) : null}
                  <Artwork
                    src="/haiba/emoji/gift.webp"
                    alt=""
                    style={{
                      position: "absolute",
                      right: "-12px",
                      bottom: "-10px",
                      width: "38px",
                      height: "38px",
                      display: "block",
                      filter: "drop-shadow(0 4px 6px rgba(76,52,140,0.25))",
                    }}
                  />
                </span>
                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: "900",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.12",
                    marginTop: "18px",
                    maxWidth: "250px",
                  }}
                >
                  {v.exitA}
                  <span style={{ color: "#6C3FFA" }}>{v.exitB}</span>
                  {v.exitC}
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: "600",
                    color: "#6B6880",
                    marginTop: "6px",
                  }}
                >
                  {"Every month, with Haiba."}
                </div>
                <button
                  onClick={v.reserve}
                  className="hb-press"
                  style={{
                    marginTop: "16px",
                    width: "100%",
                    font: "inherit",
                    fontSize: "17px",
                    fontWeight: "800",
                    border: "0",
                    borderRadius: "999px",
                    padding: "16px",
                    cursor: "pointer",
                    background: "#1E1B2E",
                    color: "#C0F402",
                  }}
                >
                  {v.ctaShort}
                </button>
                <button
                  onClick={v.closeExit}
                  className="hb-press"
                  style={{
                    width: "100%",
                    font: "inherit",
                    border: "0",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#6B6880",
                    fontSize: "15px",
                    fontWeight: "600",
                    padding: "14px 16px 4px 16px",
                    minHeight: "48px",
                  }}
                >
                  {"No thanks"}
                </button>
              </div>
            </div>
          </>
        ) : null}
        {v.reservedOpen ? (
          <>
            <div
              className="hb-fade"
              style={{
                position: "fixed",
                inset: "0",
                background: "rgba(20,16,40,0.55)",
                zIndex: "51",
                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <div
                className="hb-up"
                role="dialog"
                aria-label="You are in"
                style={{
                  position: "relative",
                  width: "100%",
                  boxSizing: "border-box",
                  background: "#FFFFFF",
                  color: "#1E1B2E",
                  borderRadius: "14px 14px 0 0",
                  padding: "0 20px 18px 20px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Artwork
                  className="hb-pop"
                  src="/haiba/birds/02-jump.png"
                  alt=""
                  style={{ height: "160px", width: "auto", display: "block", marginTop: "-70px" }}
                />
                <div
                  style={{
                    fontSize: "27px",
                    fontWeight: "900",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.1",
                    marginTop: "4px",
                  }}
                >
                  {"You're in, "}
                  {v.name}
                  {"!"}
                </div>
                <div
                  style={{
                    fontSize: "15.5px",
                    fontWeight: "500",
                    color: "#4A4660",
                    marginTop: "6px",
                  }}
                >
                  {"Your price is locked at "}
                  <b style={{ color: "#1E1B2E" }}>{v.priceYear}</b>
                  {"."}
                </div>
                <div
                  style={{
                    width: "100%",
                    marginTop: "16px",
                    borderRadius: "12px",
                    background: "#F6F3FF",
                    padding: "4px 16px",
                    boxSizing: "border-box",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "11px 0",
                      fontSize: "15px",
                      fontWeight: "600",
                      color: "#4A4660",
                    }}
                  >
                    <span>{"Paid today"}</span>
                    <span style={{ fontWeight: "800", color: "#1E1B2E" }}>{v.dep2}</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "11px 0",
                      borderTop: "1px solid #E6E0F6",
                      fontSize: "15px",
                      fontWeight: "600",
                      color: "#4A4660",
                    }}
                  >
                    <span>
                      {"Pay on "}
                      {v.launch}
                    </span>
                    <span style={{ fontWeight: "800", color: "#1E1B2E" }}>
                      {v.rest}
                      {" + VAT"}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "13.5px",
                    fontWeight: "600",
                    color: "#6B6880",
                    marginTop: "10px",
                  }}
                >
                  {"We will remind you before "}
                  {v.launch}
                  {". Refunds through support."}
                </div>
                <button
                  onClick={v.closeReserved}
                  className="hb-press"
                  style={{
                    marginTop: "16px",
                    width: "100%",
                    font: "inherit",
                    fontSize: "17px",
                    fontWeight: "800",
                    border: "0",
                    borderRadius: "999px",
                    padding: "16px",
                    cursor: "pointer",
                    background: "#1E1B2E",
                    color: "#C0F402",
                  }}
                >
                  {"Done"}
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
