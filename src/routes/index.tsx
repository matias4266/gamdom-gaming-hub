import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Gamdom: Crypto Casino \u0026 Sportsbook - Play \u0026 Bet Online" }] }),
  staticData: { importedDocument: { html: { "lang": "en-GB", "style": { "--toast-anchor-top": "74px", "--toast-anchor-right": "32px" } as import("react").CSSProperties }, body: { "data-site-import-responsive-incomplete": "class-range-budget", "style": { position: "relative" } } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="ssr-styles" />
      <div id="router-container">
        <div className="jkSMeA">
          <div className="jwSslY" data-shell-revamp="">
            <nav className="heftMZ min-h-0 [grid-area:sidenav]" aria-label="Main navigation">
              <div className="bEvNSO">
                <div className="blhGGw items-center">
                  <button className={"jwccWX erFxGx items-center cursor-pointer [-webkit-tap-highlight-color:transparent] [&:active]:duration-100 [&[data-pressed]]:duration-100"} type="button" tabIndex={0} data-react-aria-pressable="true" aria-label="Collapse navigation" aria-expanded="true" aria-controls="_R_men_" id="react-aria-_R_1cmen_">
                    <svg viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="12" aria-hidden="true">
                      <path d="M1.2 2.4H14.8C15.4629 2.4 16 1.86289 16 1.2C16 0.537109 15.4629 0 14.8 0H1.2C0.537109 0 0 0.537109 0 1.2C0 1.86289 0.537109 2.4 1.2 2.4Z" fill="currentColor" />
                      <path d="M14.8 4.7999H1.2C0.537109 4.7999 0 5.33701 0 5.9999C0 6.66279 0.537109 7.1999 1.2 7.1999H14.8C15.4629 7.1999 16 6.66279 16 5.9999C16 5.33701 15.4629 4.7999 14.8 4.7999Z" fill="currentColor" />
                      <path d="M14.8 9.60005H1.2C0.537109 9.60005 0 10.1372 0 10.8001C0 11.4629 0.537109 12.0001 1.2 12.0001H14.8C15.4629 12.0001 16 11.4629 16 10.8001C16 10.1372 15.4629 9.60005 14.8 9.60005Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
                <div className="cjlvSQ items-center isolate" data-layout="rail">
                  <span className="gfiiKr" aria-hidden="true" />
                  <a className="drMynR items-center tracking-[-0.28px]" data-selected="" href="/casino">
                    <span className="SideNavstyled__SwitchIcon-sc-oppbai-5 fhPCpY" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                        <g transform="translate(12 0)">
                          <path id="Vector" opacity="0.5" d="M10.5556 1.5365L2.10453 0.0271878C1.15402 -0.142573 0.247576 0.500292 0.0799719 1.46304L0 1.92249C1.22217 2.075 2.25471 2.96676 2.57981 4.19552L3.09628 6.14784C3.36973 6.02773 3.67972 5.98446 3.99524 6.04081C4.59391 6.14775 5.05321 6.58414 5.22432 7.13333C5.57056 6.67654 6.14954 6.42555 6.74821 6.53249C7.60506 6.68554 8.1772 7.51315 8.0261 8.38102C7.69781 10.2668 5.69991 11.7825 4.75175 12.4059L6.19935 17.8779C6.27696 18.1712 6.30931 18.4661 6.30217 18.7553L7.52009 18.9728C8.47061 19.1426 9.37705 18.4997 9.54465 17.537L11.9731 3.5872C12.1408 2.62436 11.5061 1.70626 10.5556 1.5365Z" fill="currentColor" />
                        </g>
                        <g transform="translate(0 3)">
                          <path id="Vector" d="M12.9394 1.41533C12.7085 0.562461 11.9293 -4.7809e-05 11.0777 3.0477e-09C10.9125 3.0477e-09 10.7445 0.0211809 10.5773 0.0655026L1.42995 2.49148C0.401094 2.76435 -0.209486 3.8111 0.0661932 4.82945L4.06061 19.5847C4.29151 20.4375 5.07073 21 5.9223 21C6.08751 21 6.25551 20.9788 6.42265 20.9345L15.57 18.5085C16.5989 18.2356 17.2095 17.1889 16.9338 16.1705L12.9394 1.41533ZM5.8213 11.5013C5.66619 11.3663 5.60827 11.1522 5.67435 10.9585L7.07308 6.85921C7.19008 6.5163 7.62203 6.40174 7.89659 6.6408L11.1788 9.49872C11.3339 9.63379 11.3918 9.84784 11.3257 10.0415L9.92696 14.1408C9.80997 14.4837 9.37802 14.5984 9.10345 14.3592L5.8213 11.5013Z" fill="currentColor" />
                        </g>
                      </svg>
                    </span>
                    <span className="bRQLSW">
                      <span className="kryoQx">
                        <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 hxPEwr">Casino</span>
                      </span>
                    </span>
                  </a>
                  <a className="drMynR items-center tracking-[-0.28px]" href="/sports">
                    <span className="SideNavstyled__SwitchIcon-sc-oppbai-5 fhPCpY" aria-hidden="true">
                      <svg viewBox="0 0 21.9889 22" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
                        <g id="Group">
                          <path id="Vector" d="M11.8901 1.7771C12.1389 1.4473 12.0989 0.747796 12.0635 0.130738C12.0621 0.104141 12.0606 0.078128 12.0592 0.0517103C11.7104 0.0184069 11.3573 0 11 0C9.63071 0 8.32054 0.252251 7.11131 0.709542C7.97391 1.12408 9.30915 1.83758 10.7933 2.89181C11.2997 2.45604 11.6816 2.05374 11.8901 1.7771Z" fill="currentColor" />
                          <path id="Vector_2" opacity="0.8" d="M17.4636 8.0538C16.9214 8.11505 16.4642 8.20402 16.0731 8.32882C17.9425 11.5926 18.6713 15.7161 18.8497 18.7034C20.7016 16.8164 21.8777 14.2655 21.9889 11.4399C20.7129 9.87144 19.0224 7.87697 17.4636 8.0538Z" fill="currentColor" />
                          <path id="Vector_3" d="M6.35055 5.23655C7.66401 4.96324 8.89799 4.30217 9.88188 3.60437C7.82931 2.19069 6.11734 1.45702 5.77679 1.31737C3.64731 2.46855 1.94325 4.30271 0.951892 6.52508C2.24046 6.01167 3.63601 5.75046 5.00672 5.49596C5.45015 5.4136 5.90852 5.3285 6.35055 5.23655Z" fill="currentColor" />
                          <path id="Vector_4" d="M13.9536 5.5564C14.0708 5.67423 14.1877 5.79407 14.3039 5.91617C14.7323 6.36599 15.1211 6.85798 15.4777 7.37851C15.9969 7.18247 16.6081 7.04345 17.3398 6.96073C19.0638 6.76572 20.5968 8.13139 21.9125 9.6349C21.6304 7.35564 20.6528 5.29277 19.1963 3.6659C18.4012 3.76171 17.5148 3.92404 16.6114 4.19362C16.0188 4.37062 15.075 4.85154 13.9536 5.5564Z" fill="currentColor" />
                          <path id="Vector_5" d="M12.5062 11.2371C12.9574 9.70897 13.48 8.6074 14.4925 7.89236C14.1886 7.45613 13.8616 7.04673 13.5074 6.67481C13.3435 6.50271 13.1778 6.33651 13.0114 6.17323C8.94916 8.93827 3.38466 14.0175 2.87867 18.4184C4.5677 20.2663 6.87922 21.5337 9.48139 21.8932C10.4289 20.0068 11.3206 16.172 11.8507 13.8913C12.1054 12.7959 12.3252 11.85 12.5062 11.2371Z" fill="currentColor" />
                          <path id="Vector_6" opacity="0.8" d="M7.90033 8.81383C9.31672 7.50865 10.8125 6.33826 12.1806 5.39762C11.7246 4.99416 11.2671 4.62224 10.8181 4.28115C9.68175 5.13534 8.19399 5.97665 6.57454 6.31347C6.12103 6.40784 5.65663 6.49412 5.20766 6.57746C3.47777 6.89871 1.8172 7.20982 0.420703 7.98899C0.14874 8.94628 0 9.95555 0 11C0 13.3365 0.730785 15.5014 1.97296 17.2828C2.77768 14.0967 5.53791 10.9907 7.90033 8.81383Z" fill="currentColor" />
                          <path id="Vector_7" opacity="0.8" d="M13.1281 4.76936C14.4368 3.93507 15.565 3.3582 16.297 3.1397C16.9543 2.94339 17.5991 2.80041 18.2098 2.69614C16.7987 1.46999 15.0739 0.596086 13.1699 0.215167C13.2121 0.983396 13.2305 1.82683 12.7683 2.43961C12.5488 2.73061 12.1773 3.12971 11.694 3.5627C12.1673 3.93115 12.6484 4.33295 13.1281 4.76936Z" fill="currentColor" />
                          <path id="Vector_8" opacity="0.8" d="M13.5611 11.5486C13.3894 12.1304 13.1727 13.0619 12.9221 14.1403C12.182 17.3246 11.4739 20.1739 10.6469 21.991C10.7643 21.9947 10.8817 22 11 22C13.5636 22 15.9202 21.1206 17.7905 19.6504C17.7166 16.5244 16.9672 12.1027 15.0795 8.82041C14.3474 9.36456 13.9533 10.2206 13.5611 11.5486Z" fill="currentColor" />
                        </g>
                      </svg>
                    </span>
                    <span className="bRQLSW">
                      <span className="kryoQx">
                        <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 hxPEwr">Sports</span>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
              <div className={isMobile ? "SideNavstyled__Body-sc-oppbai-9 geFrxz" : "SideNavstyled__Body-sc-oppbai-9 lcWfSq"} id="_R_men_">
                <div className="fkAcNh">
                  <div className="hfJAJs">
                    <span hidden />
                    <div className="fFSPyy" aria-label="Menu" role="treegrid" id="react-aria-_R_9kmenH1_" tabIndex={-1}>
                      <div className="kFPqOu" role="rowgroup" id="react-aria-_R_cppkmenH1_" aria-label="Main">
                        <div className="tgTYY" data-radius="8" data-current="true" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-home" data-href="/" role="row" aria-label="Home" aria-level={1} aria-posinset={1} aria-setsize={3}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <div className="iccTpv" />
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" aria-current="page" data-current="true" data-react-aria-pressable="true" href="/" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-1.1250 -1.1250 20.2500 20.2500" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="gamdom">
                                    <path id="Vector" d="M17.896 11.9686C17.755 13.5284 17.5284 14.7958 17.2528 15.9267C17.069 17.0576 15.9663 18 14.7718 18H13.3016C12.4746 18 11.8313 17.3403 11.8313 16.4922V12.6283C11.8313 11.6859 11.0962 10.932 10.1773 10.932H8.06383C7.14497 10.932 6.40985 11.6859 6.40985 12.6283V16.4922C6.40985 17.3403 5.76663 18 4.93963 18H3.19373C1.99917 18 0.98839 17.1519 0.712719 15.9267C0.437058 14.7016 0.198044 13.5295 0.0694972 11.9686C-0.093637 9.98767 0.0694974 8.10469 0.161388 6.87959C0.161388 6.12566 0.620838 5.37174 1.26406 4.90053L7.69627 0.471205C8.06383 0.188478 8.52328 0 8.98273 0C9.44218 0 9.99352 0.188478 10.3611 0.471205L16.7933 4.90053C17.4365 5.37174 17.896 6.12566 17.896 6.87959C17.9879 8.10469 18.0748 9.98938 17.896 11.9686Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Home</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" data-has-action="true" data-radius="8" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-search" role="row" aria-label="Search" aria-level={1} aria-posinset={2} aria-setsize={3}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <span className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" tabIndex={0} data-react-aria-pressable="true" role="link">
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-1.1250 -1.2466 20.2500 20.2500" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="Group">
                                    <path id="Vector" d="M17.5737 15.2742L13.4354 11.1355C14.1385 10.0161 14.5466 8.69306 14.5466 7.27316C14.5466 3.25607 11.2901 0 7.27316 0C3.25622 0 0 3.25607 0 7.27316C0 11.2904 3.25607 14.5462 7.27316 14.5462C8.81838 14.5462 10.2496 14.0631 11.4274 13.2422L15.5165 17.3316C15.8006 17.6154 16.1731 17.7568 16.5451 17.7568C16.9176 17.7568 17.2896 17.6154 17.5742 17.3316C18.142 16.7632 18.142 15.8424 17.5737 15.2742ZM7.27316 12.1898C4.55808 12.1898 2.35685 9.9887 2.35685 7.27347C2.35685 4.55823 4.55808 2.357 7.27316 2.357C9.9884 2.357 12.1895 4.55823 12.1895 7.27347C12.1895 9.9887 9.9884 12.1898 7.27316 12.1898Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Search</span>
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="tgTYY" data-has-action="true" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-favorites" role="row" aria-label="Favorites" aria-level={1} aria-posinset={3} aria-setsize={3}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <span className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" tabIndex={0} data-react-aria-pressable="true" role="link">
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.1250 -0.1250 20.2500 20.2500" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="heart, like, health, life, favorite">
                                    <path id="Vector" d="M14.261 2C14.2487 2 14.2373 2 14.2249 2C12.0911 2 10.7211 3.48889 10.0036 4.83194C9.28588 3.48889 7.91589 2 5.78208 2C5.76972 2 5.75791 2 5.74596 2C3.23546 2.02005 1.13447 4.16165 1.00661 6.87563C0.849511 10.2037 3.5049 12.4371 7.47136 15.8167C8.15814 16.4018 8.88859 17.0242 9.65626 17.696L10.0036 18L10.3507 17.696C11.1184 17.0242 11.849 16.4018 12.5356 15.8167C16.5021 12.4371 19.1505 10.1463 18.9934 6.81822C18.8655 4.10425 16.7715 2.02005 14.261 2Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Favorites</span>
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="kFPqOu" role="rowgroup" id="react-aria-_R_kppkmenH1_" aria-label="Games">
                        <div className="tgTYY" data-has-action="true" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-recently-played" role="row" aria-label="Recently Played" aria-level={1} aria-posinset={1} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <span className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" tabIndex={0} data-react-aria-pressable="true" role="link">
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="0.1138 -0.6613 19.5475 19.5475" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ overflow: "visible", focusable: "false" } as any)}>
                                  <path d="M13.2018 16.664C13.2018 17.1196 12.8325 17.489 12.3768 17.489H7.8176C4.34389 17.489 1.49979 14.6449 1.49979 11.1712C1.49979 7.69748 4.34389 4.85338 7.8176 4.85338H17.3276V6.50339H7.8176C5.23402 6.50339 3.1498 8.58762 3.1498 11.1712C3.1498 13.7548 5.23402 15.839 7.8176 15.839H12.3768C12.8325 15.839 13.2018 16.2084 13.2018 16.664Z" fill="currentColor" />
                                  <path d="M13.7163 10.462C13.5045 10.6738 13.1612 10.6738 12.9494 10.462L12.544 10.0566C12.3322 9.84485 12.3322 9.50146 12.544 9.28967L16.1552 5.67839L12.544 2.06711C12.3322 1.85531 12.3322 1.51193 12.544 1.30014L12.9494 0.894728C13.1612 0.682936 13.5045 0.682936 13.7163 0.894728L18.1165 5.2949C18.3283 5.5067 18.3283 5.85008 18.1165 6.06187L13.7163 10.462Z" fill="currentColor" />
                                  <path d="M7.8176 17.489H12.3768C12.8325 17.489 13.2018 17.1196 13.2018 16.664C13.2018 16.2084 12.8325 15.839 12.3768 15.839H7.8176C5.23402 15.839 3.1498 13.7548 3.1498 11.1712C3.1498 8.58762 5.23402 6.50339 7.8176 6.50339H17.3276V4.85338H7.8176C4.34389 4.85338 1.49979 7.69748 1.49979 11.1712C1.49979 14.6449 4.34389 17.489 7.8176 17.489ZM16.1552 5.67839L12.544 9.28967C12.3322 9.50146 12.3322 9.84485 12.544 10.0566L12.9494 10.462C13.1612 10.6738 13.5045 10.6738 13.7163 10.462L18.1165 6.06187C18.3283 5.85008 18.3283 5.5067 18.1165 5.2949L13.7163 0.894728C13.5045 0.682936 13.1612 0.682936 12.9494 0.894728L12.544 1.30014C12.3322 1.51193 12.3322 1.85531 12.544 2.06711L16.1552 5.67839Z" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Recently Played</span>
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-originals" data-href="/casino/providers/gamdom-originals" role="row" aria-label="Originals" aria-level={1} aria-posinset={2} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/casino/providers/gamdom-originals" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.6561 -1.2396 22.3122 22.3122" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="gamdom">
                                    <path id="B" opacity="0.6" d="M10.5028 9.73734C10.5942 9.73771 10.6861 9.75058 10.7758 9.77576C10.8283 9.78965 10.8801 9.80722 10.9308 9.82832L16.2155 12.1481C16.3724 12.2183 16.4733 12.3692 16.4733 12.533V17.0374C16.4733 17.0513 16.4725 17.0651 16.4711 17.0788C16.4576 17.2285 16.3604 17.3627 16.215 17.4278L10.9303 19.7502C10.8062 19.8053 10.6677 19.8293 10.5326 19.8327C10.5224 19.833 10.5122 19.8331 10.5021 19.8331H10.5003H10.4985C10.4884 19.8331 10.4782 19.833 10.468 19.8327C10.3329 19.8293 10.1944 19.8053 10.0703 19.7502L4.78561 17.4278C4.64025 17.3627 4.54298 17.2285 4.52945 17.0788C4.52806 17.0651 4.52734 17.0513 4.52734 17.0374V12.533C4.52734 12.3692 4.62822 12.2183 4.78513 12.1481L10.0698 9.82832C10.1205 9.80722 10.1723 9.78965 10.2248 9.77576C10.3145 9.75058 10.4064 9.73771 10.4978 9.73734L10.5003 9.7373L10.5028 9.73734Z" fill="currentColor" />
                                    <path id="B_2" d="M10.5015 0C10.5818 0.000437833 10.6619 0.018608 10.7339 0.0520047L13.2137 1.1911V4.25208L13.2747 4.27983L16.1167 5.57197V2.48623L16.1194 2.4875V2.48363L18.7197 3.68255C18.8924 3.76265 19.0014 3.92498 19 4.10309L19 4.10646V10.0048C19 10.0331 18.9973 10.0607 18.9923 10.0874C18.9493 10.3149 18.7321 10.4743 18.4945 10.4747C18.4226 10.4749 18.349 10.4606 18.2781 10.4291C18.2759 10.4281 18.2736 10.4271 18.2714 10.4261L10.9496 7.09203C10.8072 7.02981 10.6536 6.99603 10.5 6.99578C10.3464 6.99603 10.1928 7.02981 10.0504 7.09203L2.72859 10.4261C2.72636 10.4271 2.72412 10.4281 2.72188 10.4291C2.65095 10.4606 2.57738 10.4749 2.50554 10.4747C2.26791 10.4743 2.05068 10.3149 2.00772 10.0874C2.00266 10.0607 2 10.0331 2 10.0048V4.10646L2.00001 4.10309C1.99861 3.92498 2.10761 3.76265 2.28026 3.68255L4.88057 2.48363V2.4875L4.88332 2.48623V5.57197L7.7253 4.27983L7.78627 4.25208V1.1911L10.2661 0.0520047C10.338 0.018608 10.4182 0.000437833 10.4985 0H10.5015Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Originals</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-slots" data-href="/casino/slots" role="row" aria-label="Slots" aria-level={1} aria-posinset={3} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/casino/slots" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="0.5730 0.5729 19.6875 19.6875" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="Slots Icon">
                                    <path id="Vector" d="M2.07741 3.34395C2.73516 3.3156 3.41273 3.35494 4.06989 3.33803C4.79983 3.31925 4.73328 3.64635 4.72675 4.21761C5.8717 3.48749 7.25727 3.22562 8.59898 3.38771C9.88152 3.54266 11.0409 4.28149 12.3587 4.21993C12.4465 4.21582 12.5521 4.17423 12.6166 4.11643C12.8199 3.94862 12.7342 3.66062 12.8926 3.47163C12.9711 3.37793 13.1018 3.34906 13.2136 3.34511C13.6334 3.33027 14.0526 3.34161 14.4727 3.33812C14.7123 3.3409 15.2923 3.32062 15.4998 3.35321C15.5714 3.36477 15.6383 3.39652 15.6925 3.44473C15.7966 3.5366 15.8351 3.65491 15.8333 3.78938C15.8295 4.07852 15.8077 4.38348 15.7662 4.6687C15.4489 6.84824 13.8731 8.49487 12.7843 10.3257C12.1687 11.3611 11.7285 12.2892 11.4028 13.472C11.123 14.5144 10.9719 15.5871 10.9528 16.6662C10.9413 17.4809 10.9094 17.4999 10.0968 17.5L9.27133 17.4992L6.57026 17.4994L5.70325 17.5C4.85164 17.4997 4.75611 17.5095 4.79186 16.6402C4.85239 15.1686 5.2251 13.8056 6.00525 12.5505C6.7424 11.3646 7.70235 10.4118 8.68983 9.44128C9.28537 8.85547 9.8776 8.26633 10.4665 7.67389C9.87641 7.74086 9.43723 7.73597 8.84326 7.66092C7.96269 7.54965 6.97131 7.1477 6.08737 7.33595C5.43686 7.47449 4.87441 8.09071 4.75763 8.73244C4.70889 9.0003 4.78734 9.39352 4.40954 9.48354C4.23523 9.5201 4.00259 9.50468 3.82086 9.50381L2.93083 9.50074C2.65114 9.5011 2.37067 9.51136 2.09147 9.50067C1.91533 9.49392 1.70676 9.36848 1.68736 9.18117C1.65907 8.90773 1.66984 8.62003 1.67044 8.34426L1.67121 6.84562L1.67243 4.78265C1.6719 4.44736 1.6603 4.10859 1.67158 3.77397C1.68026 3.5164 1.82624 3.37518 2.07741 3.34395Z" fill="currentColor" />
                                    <g id="Vector_2" />
                                    <path id="Vector_3" opacity="0.6" d="M14.9921 9.94106L15.9575 7.68924C16.4085 7.84532 16.8502 8.04601 17.332 8.02093C17.3784 8.01852 17.4341 7.99405 17.4682 7.96005C17.5755 7.86133 17.5303 7.69191 17.6139 7.58072C17.6554 7.52561 17.7244 7.50862 17.7834 7.50629C18.0051 7.49757 18.2264 7.50424 18.4482 7.50219C18.5747 7.50382 18.881 7.49189 18.9906 7.51106C19.0284 7.51786 19.0637 7.53654 19.0923 7.5649C19.1473 7.61895 19.1676 7.68855 19.1666 7.76765C19.1647 7.93774 19.1531 8.11715 19.1312 8.28494C18.9637 9.56712 18.1316 10.5358 17.5567 11.6128C17.2317 12.2219 16.9992 12.7679 16.8273 13.4637C16.6795 14.0769 16.5998 14.708 16.5897 15.3428C16.5836 15.8221 16.5668 15.8333 16.1377 15.8333L15.7018 15.8328L14.2756 15.833L13.8178 15.8333C13.3682 15.8332 13.3177 15.8389 13.3366 15.3275C13.3686 14.4618 13.5654 13.66 13.9773 12.9216C14.3665 12.224 14.8734 11.6635 15.3948 11.0926C15.7092 10.7479 16.022 10.4014 16.3329 10.0528C16.0213 10.0922 15.7894 10.0893 15.4758 10.0452C15.3197 10.0232 15.157 9.98197 14.9921 9.94106Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Slots</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-live-games" data-href="/casino/live-games" role="row" aria-label="Live Games" aria-level={1} aria-posinset={4} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/casino/live-games" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.6244 -1.1805 21.2494 21.2494" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="Games Icon">
                                    <path id="Vector" opacity="0.6" d="M9.84481 0.175463C10.5343 -0.0497935 11.2762 -0.0582404 11.9709 0.150561L15.9988 1.38737C16.8879 1.66363 17.6334 2.27757 18.0751 3.09731C18.5167 3.91725 18.6189 4.87852 18.3604 5.77325L15.9428 13.1422C15.7904 13.6545 15.5228 14.1251 15.1605 14.518C14.7982 14.9109 14.3503 15.2159 13.852 15.4093C14.1167 14.7925 14.2522 14.1279 14.2515 13.4566V6.3709C14.25 5.0559 13.7274 3.79474 12.7978 2.86489C11.8682 1.93516 10.6074 1.41273 9.2928 1.41123H8.11305C8.55049 0.832408 9.15527 0.400806 9.84481 0.175463Z" fill="currentColor" />
                                    <path id="Vector_2" d="M9.29276 2.82815C10.2318 2.82928 11.1325 3.20259 11.7965 3.86678C12.4604 4.53092 12.8341 5.43131 12.8351 6.37048V15.345C12.8341 16.2844 12.4606 17.1855 11.7965 17.8498C11.1325 18.5139 10.2317 18.8872 9.29276 18.8884H5.04273C4.10375 18.8872 3.20299 18.5138 2.53899 17.8498C1.87497 17.1855 1.50148 16.2844 1.50035 15.345V6.37048C1.5015 5.43129 1.87509 4.53092 2.53899 3.86678C3.203 3.20259 4.10367 2.82928 5.04273 2.82815H9.29276ZM7.19368 7.79325C7.1643 7.79325 7.13464 7.79927 7.10756 7.81088C6.61277 8.03474 6.14749 8.3214 5.72236 8.66274C4.79629 9.40991 4.30604 10.2815 4.30603 11.1862C4.30612 11.4624 4.37751 11.7341 4.51251 11.9737C4.64751 12.2131 4.84189 12.4122 5.07593 12.5516C5.31003 12.6911 5.57564 12.7659 5.84687 12.7685C6.11815 12.771 6.38535 12.7012 6.62196 12.5661L6.31483 13.6089C6.30487 13.6427 6.30261 13.679 6.30861 13.7137C6.31464 13.7483 6.32952 13.781 6.35011 13.8092C6.37075 13.8373 6.3971 13.8608 6.42793 13.8766C6.45877 13.8924 6.49303 13.9004 6.52754 13.9005H7.86086C7.89537 13.9005 7.92962 13.8923 7.96047 13.8766C7.99141 13.8608 8.01866 13.8375 8.03933 13.8092C8.0599 13.781 8.07376 13.7483 8.0798 13.7137C8.08579 13.679 8.08353 13.6427 8.07357 13.6089L7.76644 12.5661C8.00302 12.7013 8.27027 12.771 8.54153 12.7685C8.81286 12.7659 9.07934 12.6912 9.31351 12.5516C9.54747 12.4121 9.742 12.2131 9.87693 11.9737C10.0119 11.7341 10.0823 11.4624 10.0824 11.1862C10.0824 10.2815 9.59225 9.40996 8.66604 8.66274C8.24031 8.32121 7.77424 8.03463 7.27877 7.81088C7.25183 7.79939 7.22289 7.79326 7.19368 7.79325Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Live Games</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-new-games" data-href="/casino/category/new-games" role="row" aria-label="New Games" aria-level={1} aria-posinset={5} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/casino/category/new-games" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.3125 -0.3125 20.6251 20.6251" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g transform="matrix(-1 0 0 1 20 0)">
                                    <g id="sparkles-two, ai 2 stars, sparkles, â¨" clipPath="url(#clip0_0_409)">
                                      <path id="Icon" d="M13.3333 6.66667C13.3333 6.20643 12.9602 5.83333 12.5 5.83333C12.0398 5.83333 11.6667 6.20643 11.6667 6.66667C11.6667 8.5904 11.241 9.78536 10.5132 10.5132C9.78536 11.241 8.5904 11.6667 6.66667 11.6667C6.20643 11.6667 5.83333 12.0398 5.83333 12.5C5.83333 12.9602 6.20643 13.3333 6.66667 13.3333C8.5904 13.3333 9.78536 13.759 10.5132 14.4868C11.241 15.2146 11.6667 16.4096 11.6667 18.3333C11.6667 18.7936 12.0398 19.1667 12.5 19.1667C12.9602 19.1667 13.3333 18.7936 13.3333 18.3333C13.3333 16.4096 13.759 15.2146 14.4868 14.4868C15.2146 13.759 16.4096 13.3333 18.3333 13.3333C18.7936 13.3333 19.1667 12.9602 19.1667 12.5C19.1667 12.0398 18.7936 11.6667 18.3333 11.6667C16.4096 11.6667 15.2146 11.241 14.4868 10.5132C13.759 9.78536 13.3333 8.5904 13.3333 6.66667Z" fill="currentColor" />
                                      <path id="Icon_2" opacity="0.6" d="M6.25 1.66667C6.25 1.20643 5.8769 0.833333 5.41667 0.833333C4.95643 0.833333 4.58333 1.20643 4.58333 1.66667C4.58333 2.86702 4.3168 3.54115 3.92897 3.92897C3.54115 4.3168 2.86702 4.58333 1.66667 4.58333C1.20643 4.58333 0.833333 4.95643 0.833333 5.41667C0.833333 5.8769 1.20643 6.25 1.66667 6.25C2.86702 6.25 3.54115 6.51653 3.92897 6.90436C4.3168 7.29219 4.58333 7.96631 4.58333 9.16667C4.58333 9.62691 4.95643 10 5.41667 10C5.8769 10 6.25 9.62691 6.25 9.16667C6.25 7.96631 6.51653 7.29219 6.90436 6.90436C7.29219 6.51653 7.96631 6.25 9.16667 6.25C9.62691 6.25 10 5.8769 10 5.41667C10 4.95643 9.62691 4.58333 9.16667 4.58333C7.96631 4.58333 7.29219 4.3168 6.90436 3.92897C6.51653 3.54115 6.25 2.86702 6.25 1.66667Z" fill="currentColor" />
                                    </g>
                                    <defs>
                                      <clipPath id="clip0_0_409">
                                        <rect width="20" height="20" fill="white" />
                                      </clipPath>
                                    </defs>
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">New Games</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-exclusive" data-href="/casino/category/gamdom-exclusives" role="row" aria-label="Exclusive" aria-level={1} aria-posinset={6} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/casino/category/gamdom-exclusives" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.1252 -0.1250 20.2503 20.2503" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="diamond, pro, premium">
                                    <path id="Vector" opacity="0.5" d="M17.2011 13.7104V17.5628C12.4023 19.5509 7.25069 19.4067 2.80078 17.5628V13.7104C5.13684 14.585 7.56633 15.0445 10.0009 15.0445C12.4347 15.0448 14.864 14.585 17.2011 13.7104Z" fill="currentColor" />
                                    <path id="Vector_2" d="M17.2002 11.8004L19 6.40032L14.5001 8.20016L10 1L5.49986 8.19989L1 6.40005L2.79984 11.8001C7.24975 13.6442 12.4014 13.7884 17.2002 11.8004Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Exclusive</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-providers" data-href="/casino/providers" role="row" aria-label="Providers" aria-level={1} aria-posinset={7} aria-setsize={7}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/casino/providers" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.1250 0.3750 20.2500 20.2500" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="web3, crypto-space, nft">
                                    <path id="Vector" opacity="0.6" d="M1.7389 11.913C1.85284 11.8565 1.98637 11.8565 2.1003 11.913L8.85855 15.2621C9.57749 15.6184 10.4225 15.6184 11.1414 15.2621L17.8997 11.913C18.0136 11.8565 18.1471 11.8565 18.2611 11.913L18.3022 11.9333C19.2326 12.3944 19.2326 13.723 18.3022 14.1841L11.1414 17.7327C10.4225 18.089 9.57749 18.089 8.85855 17.7327L1.69782 14.1841C0.767391 13.723 0.767397 12.3944 1.69782 11.9333L1.7389 11.913Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
                                    <path id="Vector_2" d="M11.1414 3.2672C10.4225 2.91094 9.57749 2.91093 8.85855 3.2672L1.69782 6.81581C0.767397 7.27689 0.767391 8.60549 1.69782 9.06657L8.85855 12.6151C9.57749 12.9715 10.4225 12.9715 11.1414 12.6152L18.3022 9.06657C19.2326 8.60549 19.2326 7.2769 18.3022 6.81581L11.1414 3.2672Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Providers</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="kFPqOu" role="rowgroup" id="react-aria-_R_sppkmenH1_" aria-label="Promotions">
                        <div className="tgTYY" style={{ "--item-accent": "#FFB826" } as CSSProperties} data-label-fill="true" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-koth" data-href="/koth" role="row" aria-label="King of the Hill" aria-level={1} aria-posinset={1} aria-setsize={4}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/koth" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-1.2500 -1.2500 22.5000 22.5000" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="Frame 2135558606">
                                    <g id="Vector">
                                      <path d="M0 7.63158L3 5.73684L4 10.4737L7 8.57895V2.89474L10 1L13 2.89474V8.57895L16 10.4737L17 5.73684L20 7.63158V17.1053L17 19L10 15.2105L3 19L0 17.1053V7.63158Z" fill="#E9B63F" />
                                      <path d="M10 1L13 2.89474V8.57895L20 17.1053L17 19L10 15.2105V1Z" fill="#C88B18" />
                                      <path d="M0 17.1053L7 8.57895V2.89474L10 1V13.3158L3 17.1053H0Z" fill="#FFE296" />
                                      <path d="M0 17.1053L3 19L10 15.2105L17 19L20 17.1053L10 12.3684L0 17.1053Z" fill="#F4C553" />
                                    </g>
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">King of the Hill</span>
                              </span>
                              <span className="NavigationTreeV4styled__ItemBadge-sc-1haacip-8 gHgOtV">
                                <span className="eVmVfy">$100k</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" data-label-bold="true" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-advent-calendar" data-href="/christmas-calendar" role="row" aria-label="Advent Calendar" aria-level={1} aria-posinset={2} aria-setsize={4}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/christmas-calendar" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg style={{ display: "block" }} preserveAspectRatio="xMidYMid meet" width="18" height="18" viewBox="-1.0347 -1.2331 22.5000 22.5000" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" aria-hidden="true" {...({ overflow: "visible", focusable: "false" } as any)}>
                                  <g id="Frame 2135558606">
                                    <g id="Vector">
                                      <use xlinkHref="#stroke0_0_164" fill="#4A545E" />
                                      <use xlinkHref="#stroke0_0_164" fill="url(#paint0_linear_0_164)" />
                                    </g>
                                    <g id="Vector_2">
                                      <use xlinkHref="#stroke1_0_164" fill="#73828F" />
                                      <use xlinkHref="#stroke1_0_164" fill="url(#paint1_linear_0_164)" />
                                    </g>
                                  </g>
                                  <defs>
                                    <linearGradient id="paint0_linear_0_164" x1="10.2153" y1="10.0169" x2="19.2153" y2="10.0169" gradientUnits="userSpaceOnUse">
                                      <stop stopColor="#00FF88" />
                                      <stop offset="1" stopColor="#00801E" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_0_164" x1="5.71527" y1="0.0169067" x2="5.71527" y2="20.0169" gradientUnits="userSpaceOnUse">
                                      <stop stopColor="#00801E" />
                                      <stop offset="1" stopColor="#00FF88" />
                                    </linearGradient>
                                    <path id="stroke0_0_164" d="M11.2153 17.9169C16.0153 17.6169 19.2153 15.0169 19.2153 15.0169C19.2153 15.0169 17.6153 14.1169 15.6153 12.4169C17.2153 11.8169 18.2153 11.0169 18.2153 11.0169C18.2153 11.0169 15.9153 9.71691 13.6153 7.41691C15.2153 6.81691 16.2153 6.01691 16.2153 6.01691C16.2153 6.01691 12.3153 3.81691 10.2153 0.0169067V20.0169H11.2153V17.9169Z" />
                                    <path id="stroke1_0_164" d="M10.2153 20.0169V0.0169067C8.11527 3.81691 4.21527 6.01691 4.21527 6.01691C4.21527 6.01691 5.21527 6.81691 6.81527 7.41691C4.51527 9.71691 2.21527 11.0169 2.21527 11.0169C2.21527 11.0169 3.21527 11.8169 4.81527 12.5169C2.81527 14.1169 1.21527 15.0169 1.21527 15.0169C1.21527 15.0169 4.41527 17.6169 9.21527 17.9169V20.0169H10.2153Z" />
                                  </defs>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Advent Calendar</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-rewards" data-href="/rewards" role="row" aria-label="Rewards" aria-level={1} aria-posinset={3} aria-setsize={4}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/rewards" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="1.2029 0.7446 19.5941 19.5941" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="gift-1, present">
                                    <g id="Icon" opacity="0.6">
                                      <path d="M11.9174 11.9168H18.334V17.4168C18.334 18.4294 17.5132 19.2502 16.5007 19.2502H11.9174V11.9168Z" fill="currentColor" />
                                      <path d="M10.084 11.9168H3.66738V17.4168C3.66738 18.4294 4.48819 19.2502 5.50072 19.2502H10.084V11.9168Z" fill="currentColor" />
                                    </g>
                                    <path id="Icon_2" d="M5.5 4.2776C5.5 2.92757 6.59441 1.83315 7.94444 1.83315C9.17305 1.83315 10.2714 2.39094 11 3.26708C11.7286 2.39094 12.827 1.83315 14.0556 1.83315C15.4056 1.83315 16.5 2.92757 16.5 4.2776C16.5 5.0651 16.2708 5.79908 15.8756 6.41649H17.4167C18.4292 6.41649 19.25 7.2373 19.25 8.24982C19.25 9.26234 18.4292 10.0832 17.4167 10.0832H11.9167V6.41649H12.5278C13.7091 6.41649 14.6667 5.45887 14.6667 4.2776C14.6667 3.94009 14.3931 3.66649 14.0556 3.66649C12.8743 3.66649 11.9167 4.6241 11.9167 5.80538V6.41649H10.0833V5.80538C10.0833 4.6241 9.12572 3.66649 7.94444 3.66649C7.60694 3.66649 7.33333 3.94009 7.33333 4.2776C7.33333 5.45887 8.29095 6.41649 9.47222 6.41649H10.0833V10.0832H4.58333C3.57081 10.0832 2.75 9.26234 2.75 8.24982C2.75 7.2373 3.57081 6.41649 4.58333 6.41649H6.12444C5.72916 5.79908 5.5 5.0651 5.5 4.2776Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Rewards</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-promotions" data-href="/promotions" role="row" aria-label="Promotions" aria-level={1} aria-posinset={4} aria-setsize={4}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/promotions" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0.7394 0.7468 22.5140 22.5140" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <path d="M9.87 2.89a3 3 0 0 1 4.26-.01l.73.73q.44.43 1.06.44h1.03a3 3 0 0 1 3 3V8.1c0 .4.17.78.45 1.06l.72.72c.57.56.88 1.32.88 2.12.01.8-.3 1.56-.86 2.13l-.74.74a1.5 1.5 0 0 0-.44 1.06v1.03a3 3 0 0 1-3.01 3h-1.03q-.62.02-1.06.45l-.72.72a3.03 3.03 0 0 1-4.26.01l-.73-.73a1.5 1.5 0 0 0-1.07-.44H7.05a3 3 0 0 1-3-3.01v-1.03q-.01-.62-.45-1.07l-.72-.71a3 3 0 0 1 0-4.26l.72-.73q.43-.44.44-1.07V7.06c0-1.66 1.35-3.01 3.01-3.01h1.03c.4 0 .79-.16 1.07-.44zm4.7 10.8a.87.87 0 1 0 0 1.76c.49 0 .88-.4.88-.88a.87.87 0 0 0-.87-.87m.62-4.88a.87.87 0 0 0-1.23 0L8.8 13.95a.88.88 0 0 0 .62 1.5q.37-.01.62-.26l5.14-5.14a.9.9 0 0 0 0-1.24m-5.75-.25a.9.9 0 0 0-.89.87c0 .49.4.88.89.88.48 0 .87-.4.87-.88a.87.87 0 0 0-.87-.87" fill="currentColor" />
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Promotions</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="kFPqOu" role="rowgroup" id="react-aria-_R_14ppkmenH1_" aria-label="Help">
                        <div className="tgTYY" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-affiliate" data-href="/affiliates-info" role="row" aria-label="Affiliate" aria-level={1} aria-posinset={1} aria-setsize={2}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <a className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" data-react-aria-pressable="true" href="/affiliates-info" tabIndex={0}>
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="1.0000 1.0000 18.0000 18.0000" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="money-hand, coins">
                                    <path id="Union" d="M15.1426 2C16.7197 2 18 3.28028 18 4.85742C17.9998 6.43444 16.7196 7.71387 15.1426 7.71387C14.3015 7.71379 13.5449 7.3493 13.0215 6.77051L9.27344 8.93457C9.37458 9.27228 9.42871 9.62971 9.42871 10C9.42871 10.3703 9.37458 10.7277 9.27344 11.0654L13.0215 13.2295C13.5449 12.6507 14.3015 12.2862 15.1426 12.2861C16.7196 12.2861 17.9998 13.5656 18 15.1426C18 16.7197 16.7197 18 15.1426 18C13.5656 17.9998 12.2861 16.7196 12.2861 15.1426C12.2862 14.8175 12.3399 14.5042 12.4404 14.2129L8.77832 12.0986C8.10861 13.0741 6.9853 13.7139 5.71387 13.7139C3.66435 13.7136 2 12.0496 2 10C2 7.95043 3.66434 6.28636 5.71387 6.28613C6.9853 6.28613 8.10861 6.92594 8.77832 7.90137L12.4404 5.78711C12.3399 5.49576 12.2862 5.18246 12.2861 4.85742C12.2861 3.28037 13.5656 2.00015 15.1426 2Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Affiliate</span>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="tgTYY" data-has-action="true" tabIndex={-1} data-react-aria-pressable="true" id="react-aria-_R_9kmenH1_-support" role="row" aria-label="Support" aria-level={1} aria-posinset={2} aria-setsize={2}>
                          <div style={{ display: "contents" }} role="gridcell" aria-colindex={1}>
                            <span className="NavigationTreeV4styled__ItemLink-sc-1haacip-4 kWDNBs" tabIndex={0} data-react-aria-pressable="true" role="link">
                              <span className="NavigationTreeV4styled__ItemIcon-sc-1haacip-3 hGtoGB" aria-hidden="true">
                                <svg viewBox="-0.1250 -0.1250 20.2500 20.2500" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18" aria-hidden="true" preserveAspectRatio="xMidYMid meet" {...({ focusable: "false" } as any)}>
                                  <g id="rescue-ring, swim-boyle, help, support">
                                    <path id="Vector" d="M6.36496 2.94979C4.18058 4.17998 2.81249 6.42939 2.73702 8.87916L2.56434 8.92405C1.28893 9.25709 0.670262 11.0098 1.17675 12.8539C1.68279 14.6966 3.11706 15.9129 4.39293 15.5801L5.14349 15.3831C5.54415 15.2782 5.73972 14.7371 5.5829 14.1679L4.44255 10.0147V9.09455C4.44255 7.15627 5.50132 5.36771 7.2209 4.39802C8.94207 3.42789 11.0582 3.42789 12.7789 4.39802C14.4985 5.36771 15.5573 7.15627 15.5573 9.09455V10.0185L14.4833 13.9273C14.038 14.4952 13.4776 14.9823 12.8213 15.351C12.492 15.5376 12.1462 15.6816 11.7922 15.7957C11.6259 15.4938 11.3673 15.2968 11.0721 15.2968H8.67284C8.16612 15.2968 7.7607 15.8682 7.7607 16.5776V16.7196C7.7607 17.4277 8.16612 18 8.67284 18H11.0723C11.4145 18 11.7075 17.7364 11.8641 17.3494C12.4603 17.1928 13.0423 16.9651 13.5921 16.6561C14.1763 16.3269 14.6995 15.9224 15.1562 15.4618L15.6081 15.5803C16.8828 15.9131 18.3182 14.6969 18.8233 12.8541C19.3296 11.01 18.7114 9.25731 17.4353 8.92427L17.263 8.87828C17.186 6.42829 15.8193 4.17998 13.6344 2.95001C12.5111 2.31667 11.2549 2 9.99924 2C8.74445 1.99978 7.48876 2.31645 6.36496 2.94979Z" fill="currentColor" />
                                  </g>
                                </svg>
                              </span>
                              <span className="kryoQx NavigationTreeV4styled__ItemLabel-sc-1haacip-7 cQGirS">
                                <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Support</span>
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <span hidden />
                  </div>
                </div>
              </div>
            </nav>
            <ImportedHeader />
            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 hovGF hqQUUr [grid-area:main] [scroll-padding-top:calc(74px)] [scrollbar-width:none]" data-site-import-scroll-root="">
              <main className="bndTCH">
                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bsEzFJ min-h-full">
                  <div>
                    <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa jyiPux">
                      <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG kCsHCB">
                        <a className={"efIzhN isolate [container-type:inline-size] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino">
                          <span className="dLyQOd [container-type:size] [grid-area:art]">
                            <span className="ggkcdh aspect-[628/170]">
                              <picture className="kaQDtF eFKMnW">
                                <source srcSet="/site-assets/5739175e140e464d.avif 418w, /site-assets/1fa742fa99200331.avif 628w, /site-assets/19a947fa564c75e4.avif 836w, /site-assets/3781324cc9659318.avif 1256w, /site-assets/cff2ef8a4fe65728.avif 1884w" type="image/avif" sizes="(min-width: 768px) 628px, 418px" />
                                <source srcSet="/site-assets/d57a6fb559eec376.webp 418w, /site-assets/5dde4c2ed3ffdf1a.webp 628w, /site-assets/e48d8679d7aec84f.webp 836w, /site-assets/e922aab4991ba7f4.webp 1256w, /site-assets/f03a12902459c725.webp 1884w" type="image/webp" sizes="(min-width: 768px) 628px, 418px" />
                                <img alt="" height="510" loading="eager" width="1884" src="/site-assets/f03a12902459c725.webp" />
                              </picture>
                              <picture className="kaQDtF">
                                <source srcSet="/site-assets/5739175e140e464d.avif 418w, /site-assets/1fa742fa99200331.avif 628w, /site-assets/19a947fa564c75e4.avif 836w, /site-assets/3781324cc9659318.avif 1256w, /site-assets/cff2ef8a4fe65728.avif 1884w" type="image/avif" sizes="(min-width: 768px) 628px, 418px" />
                                <source srcSet="/site-assets/d57a6fb559eec376.webp 418w, /site-assets/5dde4c2ed3ffdf1a.webp 628w, /site-assets/e48d8679d7aec84f.webp 836w, /site-assets/e922aab4991ba7f4.webp 1256w, /site-assets/f03a12902459c725.webp 1884w" type="image/webp" sizes="(min-width: 768px) 628px, 418px" />
                                <img alt="" height="510" loading="eager" fetchPriority="high" width="1884" src="/site-assets/f03a12902459c725.webp" />
                              </picture>
                            </span>
                          </span>
                          <span className="TopBannerCardsstyled__ArtBoost-sc-t4fgzz-7 bvIFRJ" aria-hidden="true" />
                          <span className="hUuygv" aria-hidden="true" />
                          <span className="hvOrHR [grid-area:text]">
                            <span className="gRbZx">
                              <img className="bvGuLz self-start object-top-left" width="133" height="20" alt="" aria-hidden="true" src="/site-assets/8fd67135f893d4e7-17c07e3ba407a0f1494ab81a012a70c5.png" />
                              <span className="dvnGs">Casino</span>
                            </span>
                            <span className="juTYK bOlrbx text-ellipsis"><span className="iscmkF">8000+</span> Games</span>
                          </span>
                          <span className="XZsQD items-center">
                            <span className="kaCkXF items-center">
                              <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq hOSYpj" />
                              <span className="bGugbn text-ellipsis"><span className="jKkNFP">1,936</span> Playing</span>
                            </span>
                            <span className="iwbTxf items-center">Play Casino<img className="dTBtPK" width="14" height="14" alt="" aria-hidden="true" src="/site-assets/be8f60978f18f192-44a40a0466d2e0f2ba36eef2d73e4f00.png" /></span>
                          </span>
                        </a>
                        <a className={"efIzhN isolate [container-type:inline-size] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports">
                          <span className="dLyQOd [container-type:size] [grid-area:art]">
                            <span className="beEGkg aspect-[628/170]">
                              <picture className="kaQDtF eFKMnW">
                                <source srcSet="/site-assets/c03a5c31cf63e1a6.avif 418w, /site-assets/3911168ebd159937.avif 628w, /site-assets/b3abca108a6a1048.avif 836w, /site-assets/86e2eae92a47d4b9.avif 1256w, /site-assets/1cada8805bfb4866.avif 1884w" type="image/avif" sizes="(min-width: 768px) 628px, 418px" />
                                <source srcSet="/site-assets/ed7ce9149b136bb7.webp 418w, /site-assets/c838540db7da3051.webp 628w, /site-assets/23b6eda9ca46fd1b.webp 836w, /site-assets/b26ec7a61535ccb0.webp 1256w, /site-assets/d9b2b5837840926d.webp 1884w" type="image/webp" sizes="(min-width: 768px) 628px, 418px" />
                                <img alt="" height="510" loading="eager" width="1884" src="/site-assets/d9b2b5837840926d.webp" />
                              </picture>
                              <picture className="kaQDtF">
                                <source srcSet="/site-assets/c03a5c31cf63e1a6.avif 418w, /site-assets/3911168ebd159937.avif 628w, /site-assets/b3abca108a6a1048.avif 836w, /site-assets/86e2eae92a47d4b9.avif 1256w, /site-assets/1cada8805bfb4866.avif 1884w" type="image/avif" sizes="(min-width: 768px) 628px, 418px" />
                                <source srcSet="/site-assets/ed7ce9149b136bb7.webp 418w, /site-assets/c838540db7da3051.webp 628w, /site-assets/23b6eda9ca46fd1b.webp 836w, /site-assets/b26ec7a61535ccb0.webp 1256w, /site-assets/d9b2b5837840926d.webp 1884w" type="image/webp" sizes="(min-width: 768px) 628px, 418px" />
                                <img alt="" height="510" loading="eager" width="1884" src="/site-assets/d9b2b5837840926d.webp" />
                              </picture>
                            </span>
                          </span>
                          <span className="TopBannerCardsstyled__ArtBoost-sc-t4fgzz-7 bvIFRJ" aria-hidden="true" />
                          <span className="hUuygv" aria-hidden="true" />
                          <span className="hvOrHR [grid-area:text]">
                            <span className="gRbZx">
                              <img className="bvGuLz self-start object-top-left" width="139" height="20" alt="" aria-hidden="true" src="/site-assets/b089fa49c50e1b77-ba5d1dc03fd70ef887c2cd1948149ae1.png" />
                              <span className="dvnGs">Sports</span>
                            </span>
                            <span className="juTYK bOlrbx text-ellipsis"><span className="iscmkF">30+</span> Categories</span>
                          </span>
                          <span className="XZsQD items-center">
                            <span className="kaCkXF items-center">
                              <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq hOSYpj" />
                              <span className="bGugbn text-ellipsis"><span className="jKkNFP">925</span> Playing</span>
                            </span>
                            <span className="iwbTxf items-center">Play Sports<img className="dTBtPK" width="14" height="14" alt="" aria-hidden="true" src="/site-assets/be8f60978f18f192-44a40a0466d2e0f2ba36eef2d73e4f00.png" /></span>
                          </span>
                        </a>
                      </div>
                      <div className="cMVqtz">
                        <button className={"kriLsq items-center cursor-pointer text-start [filter:drop-shadow(rgba(0,0,0,0.25)_0px_2px_1px)] [&:focus-visible]:outline-1 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-1"} type="button" aria-keyshortcuts="Control+K">
                          <span className="fqvoWM items-center">
                            <img width="24" height="24" alt="" src="/site-assets/562e99abfa14f881-c5d35d7e94b3c129d90e45efee54bc49.png" />
                            <span className="cdyKHM erwtbq text-ellipsis [text-box:cap_alphabetic]">Search 8860 games</span>
                          </span>
                          <kbd className="cjNiSa [@media(min-width:768px)]:text-[#818e9d]" aria-hidden="true">Ctrl+K</kbd>
                        </button>
                      </div>
                      <div className="mPOYq ULzcH" data-site-import-carousel-root="0">
                        <div className="nejKe" aria-hidden="true" />
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 wvCKC SliderV4styled__Header-sc-22zyof-2 drAIOU items-center min-h-[36px]">
                          <a className={"SliderV4styled__StyledHeaderLink-sc-22zyof-7 gHQGMr will-change-auto [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} href="/casino/providers/gamdom-originals">
                            <div className="hfmgEk items-center">
                              <div className="ffTgZA items-center">
                                <span className="UQESo items-center" aria-hidden="true">
                                  <span className="jrznBp" />
                                </span>
                                <p className="dThJRl bJCXpx text-ellipsis">Originals</p>
                              </div>
                            </div>
                          </a>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 yHKQe">
                            <a className="eKeDHY SliderV4styled__HeaderButton-sc-22zyof-5 jDsKqH items-center" href="/casino/providers/gamdom-originals">View all</a>
                            <button className="gOssKl SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-not-allowed no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Previous" id="react-aria1877863606-_r_0_" data-at-start="true" disabled data-disabled="true">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.24" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(-90 7.5 7.5)" />
                              </svg>
                            </button>
                            <button className="hMOyYR SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-pointer no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Next" id="react-aria1877863606-_r_2_" tabIndex={0}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.5" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa DUXB">
                          <div className="swiper swiper-horizontal coyEtk list-none touch-pan-y">
                            <div className="swiper-wrapper transition-transform [transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial)]" style={{ transform: "translate3d(0px, 0px, 0px)" }}>
                              <div className="swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/blackjack">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Blackjack" src="/site-assets/69c11295bc47bb2e.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">227</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/keno">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Keno" src="/site-assets/2b98ac961ee3969a.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">198</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/crash">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Crash" src="/site-assets/9a59a30200949ab2.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">86</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/plinko">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Plinko" src="/site-assets/10fae68e79804aa6.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">82</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/mines">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Mines" src="/site-assets/f3c79ce974adcd17.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">117</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/dice">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Dice" src="/site-assets/ca551a5c9f06d0fa.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">84</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/slide">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Slide" src="/site-assets/46ba09fc5917d49c.avif" loading="eager" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">42</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/hilo">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Hilo" src="/site-assets/201d0014632cd218.avif" loading="eager" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">79</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/pocket-dice">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Pocket Dice" src="/site-assets/8e6356fd0b684b21.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">6</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/twist">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Twist" data-skeleton="surface" src="/site-assets/d273551f5a5139fc.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">7</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/roulette">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Roulette" data-skeleton="surface" src="/site-assets/f7174ace90b25f0f.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">87</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/slot-battles">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Slot Battles" data-skeleton="surface" src="/site-assets/bdca0f06e66bb9bb.webp" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">17</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <ImportedSectionWinterSlotselection />
                      <div className="mPOYq ULzcH" data-site-import-carousel-root="1">
                        <div className="nejKe" aria-hidden="true" />
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 wvCKC SliderV4styled__Header-sc-22zyof-2 drAIOU items-center min-h-[36px]">
                          <a className={"SliderV4styled__StyledHeaderLink-sc-22zyof-7 gHQGMr will-change-auto [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} href="/casino">
                            <div className="hfmgEk items-center">
                              <div className="ffTgZA items-center">
                                <span className="UQESo items-center" aria-hidden="true">
                                  <span className="cGruIZ" />
                                </span>
                                <p className="dkTSQk bJCXpx">
                                  <span className="kryoQx">
                                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Slots</span>
                                  </span>
                                </p>
                              </div>
                            </div>
                          </a>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 yHKQe">
                            <a className="eKeDHY SliderV4styled__HeaderButton-sc-22zyof-5 jDsKqH items-center" href="/casino">View all</a>
                            <button className="gOssKl SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-not-allowed no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Previous" id="react-aria1877863606-_r_k_" data-at-start="true" disabled data-disabled="true">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.24" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(-90 7.5 7.5)" />
                              </svg>
                            </button>
                            <button className="hMOyYR SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-pointer no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Next" id="react-aria1877863606-_r_m_" tabIndex={0}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.5" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa DUXB">
                          <div className="swiper swiper-horizontal coyEtk list-none touch-pan-y">
                            <div className="swiper-wrapper transition-transform [transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial)]" style={{ transform: "translate3d(0px, 0px, 0px)" }}>
                              <div className="swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rf_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Man vs Ape" src="/site-assets/6844b7f038ce78eb.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rf_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">19</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/jingle-ops-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Jingle Ops" src="/site-assets/d2bedf3875976f08.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">72</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/raven-jarl-freaky-lab">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Raven Jarl" src="/site-assets/6d86c3e2d6eb6c16.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dQpbNe uppercase [backdrop-filter:none]">Early Release</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">28</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1ri_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Eclipse Princess" src="/site-assets/ce04b60e3a728afb.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1ri_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">9</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rj_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Sweet Bonanza Xmas 2500" src="/site-assets/d31cff6908d1a38d.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rj_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">31</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/punk-city-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Punk City" src="/site-assets/965344aefe8495b5.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">9</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/submission-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Submission" src="/site-assets/0c32cdb48f6f2c42.avif" loading="eager" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/tilted-knockout-labs">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Tilted" src="/site-assets/11b1f50c9f612900.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">8</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rn_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt={"Bones & Whiskers"} src="/site-assets/63e46daf86dd12fc.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rn_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">2</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1ro_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Rain and Ruin" data-skeleton="surface" src="/site-assets/93f7815024810676.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1ro_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">4</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rp_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Hand of Anubis" data-skeleton="surface" src="/site-assets/8deb623b6a2989c8.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rp_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">9</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/high-caliber-bad-decision-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="High Caliber" data-skeleton="surface" src="/site-assets/ebe0c8ff79649d86.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">8</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/soul-slayer-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Soul Slayer" data-skeleton="surface" src="/site-assets/e571fe1d6cabbcfa.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">18</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rs_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Fury of Anubis" data-skeleton="surface" src="/site-assets/7f7666a770d66093.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rs_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">4</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rt_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Duck Hunters 2" data-skeleton="surface" src="/site-assets/76971e0b13ed9c7e.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rt_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">9</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mPOYq ULzcH" data-site-import-carousel-root="2">
                        <div className="nejKe" aria-hidden="true" />
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 wvCKC SliderV4styled__Header-sc-22zyof-2 drAIOU items-center min-h-[36px]">
                          <a className={"SliderV4styled__StyledHeaderLink-sc-22zyof-7 gHQGMr will-change-auto [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} href="/casino/live-games">
                            <div className="hfmgEk items-center">
                              <div className="ffTgZA items-center">
                                <span className="UQESo items-center" aria-hidden="true">
                                  <span className="kdohRV" />
                                </span>
                                <p className="dkTSQk bJCXpx">
                                  <span className="kryoQx">
                                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Live Games</span>
                                  </span>
                                </p>
                              </div>
                            </div>
                          </a>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 yHKQe">
                            <a className="eKeDHY SliderV4styled__HeaderButton-sc-22zyof-5 jDsKqH items-center" href="/casino/live-games">View all</a>
                            <button className="gOssKl SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-not-allowed no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Previous" id="react-aria1877863606-_r_o_" data-at-start="true" disabled data-disabled="true">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.24" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(-90 7.5 7.5)" />
                              </svg>
                            </button>
                            <button className="hMOyYR SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-pointer no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Next" id="react-aria1877863606-_r_q_" tabIndex={0}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.5" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa DUXB">
                          <div className="swiper swiper-horizontal coyEtk list-none touch-pan-y">
                            <div className="swiper-wrapper transition-transform [transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial)]" style={{ transform: "translate3d(0px, 0px, 0px)" }}>
                              <div className="swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1ru_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Gamdom" src="/site-assets/5457666fa620efba.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1ru_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1rv_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Gamdom ONE Blackjack" src="/site-assets/a1e7d6fe6e5a7b0f.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1rv_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">1</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s0_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Gamdom Auto Roulette" src="/site-assets/ed8ec24033a3928c.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s0_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s1_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Blackjack Lobby" src="/site-assets/f2a11438fa004b39.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s1_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">12</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s2_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Game Night" src="/site-assets/d5f8e831825f8b63.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s2_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">14</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s3_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Ice Fishing" src="/site-assets/a5884a977501eccb.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s3_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">8</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s4_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Immersive Roulette" src="/site-assets/e79c76afbccc3b29.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s4_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">7</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s5_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Crazy Time" src="/site-assets/27f39581e815e477.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s5_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">20</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s6_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Red Door Roulette" src="/site-assets/71dc24dea8a405c4.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s6_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">4</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s7_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Blackjack Lobby" data-skeleton="surface" src="/site-assets/153948598052143e.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s7_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">12</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s8_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Sweet Bonanza CandyLand" data-skeleton="surface" src="/site-assets/be2ca9d61bc7cb80.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s8_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">7</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1s9_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Monopoly Live" data-skeleton="surface" src="/site-assets/38baa56f1bd1ef75.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1s9_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sa_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Lightning Roulette" data-skeleton="surface" src="/site-assets/966193fb30c44e75.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sa_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sb_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Roulette 1" data-skeleton="surface" src="/site-assets/c6291475bbd1fe91.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sb_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">6</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sc_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Mega Roulette" data-skeleton="surface" src="/site-assets/7c330d6594976825.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sc_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">1</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mPOYq ULzcH" data-site-import-carousel-root="3">
                        <div className="nejKe" aria-hidden="true" />
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 wvCKC SliderV4styled__Header-sc-22zyof-2 drAIOU items-center min-h-[36px]">
                          <a className={"SliderV4styled__StyledHeaderLink-sc-22zyof-7 gHQGMr will-change-auto [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} href="/casino/category/new-games">
                            <div className="hfmgEk items-center">
                              <div className="ffTgZA items-center">
                                <span className="UQESo items-center" aria-hidden="true">
                                  <img alt="" src="/site-assets/e24646256d434625.png" />
                                </span>
                                <p className="dkTSQk bJCXpx">
                                  <span className="kryoQx">
                                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">New Games</span>
                                  </span>
                                </p>
                              </div>
                            </div>
                          </a>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 yHKQe">
                            <a className="eKeDHY SliderV4styled__HeaderButton-sc-22zyof-5 jDsKqH items-center" href="/casino/category/new-games">View all</a>
                            <button className="gOssKl SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-not-allowed no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Previous" id="react-aria1877863606-_r_s_" data-at-start="true" disabled data-disabled="true">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.24" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(-90 7.5 7.5)" />
                              </svg>
                            </button>
                            <button className="hMOyYR SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-pointer no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Next" id="react-aria1877863606-_r_u_" tabIndex={0}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.5" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa DUXB">
                          <div className="swiper swiper-horizontal coyEtk list-none touch-pan-y">
                            <div className="swiper-wrapper transition-transform [transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial)]" style={{ transform: "translate3d(0px, 0px, 0px)" }}>
                              <div className="swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/jingle-ops-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Jingle Ops" src="/site-assets/d2bedf3875976f08.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">72</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/ho-ho-high-ludo-land">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Ho Ho High" src="/site-assets/75aca5f383d16cdc.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">22</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sf_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Sweet Swap Match2Win" src="/site-assets/703859985082bed8.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sf_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">18</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/raven-jarl-freaky-lab">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Raven Jarl" src="/site-assets/6d86c3e2d6eb6c16.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dQpbNe uppercase [backdrop-filter:none]">Early Release</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">28</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/transformers-xmas-wicked-games">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Transformers Xmas" src="/site-assets/12680ba12b447660.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">26</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1si_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="School of Magic" src="/site-assets/b8ca321510e7efcb.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1si_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">13</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sj_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Frozen Legions" src="/site-assets/a4627eb76a796689.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sj_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">6</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sk_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Diner 51" src="/site-assets/4e8d0f4c360699ed.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sk_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">15</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/roached-provably-random">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Roached" src="/site-assets/773e98de9619dccd.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">4</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/mole-patrol-pocket-change">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Mole Patrol" data-skeleton="surface" src="/site-assets/f12c3465c163083c.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">4</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/charged-up-mercy-labs">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Charged Up" data-skeleton="surface" src="/site-assets/0e28fa99b4354c7c.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">22</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1so_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <span className="gnwbKq place-items-center">
                                            <span>Fate Becomes Yours</span>
                                          </span>
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1so_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">16</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sp_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Gorilla Xmas Blast - Hold and Hit 3x3" data-skeleton="surface" src="/site-assets/f4e7f5ec6a12777e.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sp_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">10</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/grave-stitch-killshot">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Grave Stitch" data-skeleton="surface" src="/site-assets/1d3392207b85be2e.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/fat-knight-spinify">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Fat Knight" data-skeleton="surface" src="/site-assets/dfe5b681c9d6cf3a.avif" />
                                        </span>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">8</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mPOYq ULzcH" data-site-import-carousel-root="4">
                        <div className="nejKe" aria-hidden="true" />
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 wvCKC SliderV4styled__Header-sc-22zyof-2 drAIOU items-center min-h-[36px]">
                          <a className={"SliderV4styled__StyledHeaderLink-sc-22zyof-7 gHQGMr will-change-auto [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} href="/casino/category/gamdom-exclusives">
                            <div className="hfmgEk items-center">
                              <div className="ffTgZA items-center">
                                <span className="UQESo items-center" aria-hidden="true">
                                  <img alt="" src="/site-assets/8e4346da3c4cf618.png" />
                                </span>
                                <p className="dkTSQk bJCXpx">
                                  <span className="kryoQx">
                                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Exclusives</span>
                                  </span>
                                </p>
                              </div>
                            </div>
                          </a>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 yHKQe">
                            <a className="eKeDHY SliderV4styled__HeaderButton-sc-22zyof-5 jDsKqH items-center" href="/casino/category/gamdom-exclusives">View all</a>
                            <button className="gOssKl SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-not-allowed no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" style={{ userSelect: "none" }} type="button" data-react-aria-pressable="true" aria-label="Previous" id="react-aria1877863606-_r_10_" data-at-start="true" disabled data-disabled="true">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.24" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(-90 7.5 7.5)" />
                              </svg>
                            </button>
                            <button className="hMOyYR SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-pointer no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Next" id="react-aria1877863606-_r_12_" tabIndex={0}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.5" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa DUXB">
                          <div className="swiper swiper-horizontal coyEtk list-none touch-pan-y">
                            <div className="swiper-wrapper transition-transform [transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial)]" style={{ transform: "translate3d(0px, 0px, 0px)" }}>
                              <div className="swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/dr-cheddar-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Dr Cheddar" src="/site-assets/07b2007ff1f6d850.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">21</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/soul-slayer-donut-gaming">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Soul Slayer" src="/site-assets/e571fe1d6cabbcfa.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">18</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/tilted-knockout-labs">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Tilted" src="/site-assets/11b1f50c9f612900.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">8</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1sv_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Le Bandit - Miami Hustle" src="/site-assets/f4734eb06834b71d.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1sv_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">12</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1t0_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Gamdolls" src="/site-assets/12433d856c2bbf80.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1t0_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">1</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1t1_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="eager" alt="Wanted Boosted" src="/site-assets/d1bc235bc7536ec4.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1t1_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">26</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/smelt-down-reelistic">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Smelt Down" src="/site-assets/749039edd03a2162.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">0</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/pistol-shrimp-reelistic">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Pistol Shrimp" src="/site-assets/84eb7995b0290195.avif" loading="eager" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">3</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/ronin-riches-pocket-change">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img alt="Ronin Riches" src="/site-assets/6e03de6fcb227dd7.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">1</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/gamdom-city-peter-and-sons">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Gamdom City" data-skeleton="surface" src="/site-assets/64d805325585cd88.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">4</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1t6_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Metal Werewolf" data-skeleton="surface" src="/site-assets/407f074748f0c859.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1t6_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">0</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/flea-circus-reelistic">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Flea Circus" data-skeleton="surface" src="/site-assets/e412d193b77e3086.avif" />
                                        </span>
                                      </div>
                                      <div className="dOZjwU items-start">
                                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bUFwCK items-start">
                                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eLOaiZ items-start">
                                            <p className="kTrjsW GamesListV4styled__ItemLikesBadge-sc-1bs9jhi-7 dcuBJU uppercase [backdrop-filter:none]">Exclusive</p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">1</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1t8_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Hasan Gamdom Adventure" data-skeleton="surface" src="/site-assets/abb186494de55c57.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1t8_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">3</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1t9_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Gamdom ONE Blackjack" data-skeleton="surface" src="/site-assets/a1e7d6fe6e5a7b0f.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1t9_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">1</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                              <div className="swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 hXvcfT" style={{ marginRight: "10px" }}>
                                <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW">
                                  <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_1ta_" aria-disabled="true" href="/casino">
                                    <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                                      <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                                        <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                                          <img loading="lazy" alt="Gamdom Auto Roulette" data-skeleton="surface" src="/site-assets/ed8ec24033a3928c.avif" />
                                        </span>
                                      </div>
                                      <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                                        <div className="jMDoSH items-center">
                                          <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                                          <p className="fRScsj htMkvz text-center" id="_r_1ta_">Not available in<br />your region</p>
                                        </div>
                                      </div>
                                    </div>
                                  </a>
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 koOHtJ ijNFFz items-center self-start max-w-full visible [backdrop-filter:blur(9.638px)]">
                                    <span className="LivePlayersCountV4styled__Dot-sc-16yvs2o-1 hZjcyq" />
                                    <span className="juTYK LivePlayersCountV4styled__Label-sc-16yvs2o-2 cMayBY text-ellipsis"><span className="eOjlvH">5</span> Playing</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mPOYq ULzcH">
                        <div className="nejKe" aria-hidden="true" />
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 wvCKC SliderV4styled__Header-sc-22zyof-2 drAIMs items-center min-h-[36px]">
                          <a className={"SliderV4styled__StyledHeaderLink-sc-22zyof-7 gHQGMr will-change-auto [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} href="/casino/providers">
                            <div className="hfmgEk items-center">
                              <div className="ffTgZA items-center">
                                <span className="UQESo items-center" aria-hidden="true">
                                  <span className="fvalBV" />
                                </span>
                                <p className="dkTSQk bJCXpx">
                                  <span className="kryoQx">
                                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 PvmAE">Providers</span>
                                  </span>
                                </p>
                              </div>
                            </div>
                          </a>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 yHKQe">
                            <a className="eKeDHY SliderV4styled__HeaderButton-sc-22zyof-5 jDsKqH items-center" href="/casino/providers">View all</a>
                            <button className="gOssKl SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-not-allowed no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Previous" id="react-aria1877863606-_r_14_" data-at-start="true" disabled data-disabled="true">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.24" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(-90 7.5 7.5)" />
                              </svg>
                            </button>
                            <button className="hMOyYR SliderV4styled__HeaderSquareButton-sc-22zyof-6 fWwWwt items-center [box-shadow:rgba(255,255,255,0.02)_0px_1px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_inset] cursor-pointer no-underline [-webkit-tap-highlight-color:transparent] [filter:drop-shadow(rgba(0,0,0,0.25)_0px_3px_2.95px)]" type="button" data-react-aria-pressable="true" aria-label="Next" id="react-aria1877863606-_r_16_" tabIndex={0}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" fillOpacity="0.5" {...({ focusable: "false" } as any)}>
                                <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa">
                          <div className="swiper swiper-horizontal coyEtk list-none touch-pan-y">
                            <div className="swiper-wrapper transition-transform [transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial)] [@media(max-width:767px)]:delay-0! [@media(max-width:767px)]:duration-0!" style={{ transform: "translate3d(0px, 0px, 0px)" }} data-site-import-responsive="1612">
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide swiper-slide-active SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1613">
                                <a className="cvZxxb" aria-label="Gamdom Originals" href="/casino/providers/gamdom-originals">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 diwTDb" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide swiper-slide-next SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1616">
                                <a className="cvZxxb" aria-label="Pragmatic Play" href="/casino/providers/pragmatic-play">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 iWhbFe" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1619">
                                <a className="cvZxxb" aria-label="Hacksaw Gaming" href="/casino/providers/hacksaw-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kWgHEu" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1622">
                                <a className="cvZxxb" aria-label="Ludo Land" href="/casino/providers/ludo-land">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 egJoMQ" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1625">
                                <a className="cvZxxb" aria-label="Donut Gaming" href="/casino/providers/donut-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 jSUAto" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1628">
                                <a className="cvZxxb" aria-label="Pragmatic Play Live" href="/casino/providers/pragmatic-play-live">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 hjjGyJ" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1631">
                                <a className="cvZxxb" aria-label="Just Slots" href="/casino/providers/just-slots">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 dkbAtn" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1634">
                                <a className="cvZxxb" aria-label="Kitsune Studios" href="/casino/providers/kitsune-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 fPxoKQ" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1637">
                                <a className="cvZxxb" aria-label="Wicked Games" href="/casino/providers/wicked-games">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 jOgRgy" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1640">
                                <a className="cvZxxb" aria-label="AvatarUX" href="/casino/providers/avatarux">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kXlJaa" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1643">
                                <a className="cvZxxb" aria-label="Peter and Sons" href="/casino/providers/peter-and-sons">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 jIiZEb" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1646">
                                <a className="cvZxxb" aria-label="Nolimit City" href="/casino/providers/nolimit-city">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 fiGZel" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1649">
                                <a className="cvZxxb" aria-label="Play'n Go" href="/casino/providers/playn-go">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bbVUxo" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1652">
                                <a className="cvZxxb" aria-label="Relax Gaming" href="/casino/providers/relax-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 cChhUK" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1655">
                                <a className="cvZxxb" aria-label="Evolution Gaming" href="/casino/providers/evolution-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kBIQx" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1658">
                                <a className="cvZxxb" aria-label="Betsoft" href="/casino/providers/betsoft">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 dOWbLA" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1661">
                                <a className="cvZxxb" aria-label="RubyPlay" href="/casino/providers/rubyplay">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 dpXIPe" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1664">
                                <a className="cvZxxb" aria-label="Novomatic" href="/casino/providers/novomatic">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 gya-dNm" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1667">
                                <a className="cvZxxb" aria-label="ELK Studios" href="/casino/providers/elk-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bspKUC" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1670">
                                <a className="cvZxxb" aria-label="Penguin King" href="/casino/providers/penguin-king">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 YCXbz" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1673">
                                <a className="cvZxxb" aria-label="Big Time Gaming" href="/casino/providers/big-time-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 gbfRCo" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1676">
                                <a className="cvZxxb" aria-label="NetEnt" href="/casino/providers/netent">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 cfeKaR" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1679">
                                <a className="cvZxxb" aria-label="ShadyLady" href="/casino/providers/shadylady">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 iAA-dOA" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1682">
                                <a className="cvZxxb" aria-label="Amusnet" href="/casino/providers/amusnet">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kJsuOR" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1685">
                                <a className="cvZxxb" aria-label="TRUE LABS" href="/casino/providers/true-labs">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bxrbFt" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1688">
                                <a className="cvZxxb" aria-label="iSoftBet" href="/casino/providers/isoftbet">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 dGNFSl" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1691">
                                <a className="cvZxxb" aria-label="Bullshark Games" href="/casino/providers/bullshark-games">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 fNLmDm" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1694">
                                <a className="cvZxxb" aria-label="Quickspin" href="/casino/providers/quickspin">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 eSVQdj" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1697">
                                <a className="cvZxxb" aria-label="Endorphina" href="/casino/providers/endorphina">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 juaNbr" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1700">
                                <a className="cvZxxb" aria-label="OneTouch" href="/casino/providers/onetouch">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ePbbBQ" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1703">
                                <a className="cvZxxb" aria-label="Fantasma" href="/casino/providers/fantasma">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 cTAyQH" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1706">
                                <a className="cvZxxb" aria-label="Spinomenal" href="/casino/providers/spinomenal">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 hyistQ" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1709">
                                <a className="cvZxxb" aria-label="Backseat Gaming" href="/casino/providers/backseat-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 iMXvzS" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1712">
                                <a className="cvZxxb" aria-label="Popiplay" href="/casino/providers/popiplay">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 dISdDm" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1715">
                                <a className="cvZxxb" aria-label="Caleta Gaming" href="/casino/providers/caleta-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kOcqwL" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1718">
                                <a className="cvZxxb" aria-label="PGSoft" href="/casino/providers/pgsoft">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 iKDfii" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1721">
                                <a className="cvZxxb" aria-label="Red Tiger Gaming" href="/casino/providers/red-tiger-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 hlvUvH" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1724">
                                <a className="cvZxxb" aria-label="Games Global" href="/casino/providers/games-global">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 cqdVyJ" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1727">
                                <a className="cvZxxb" aria-label="Trusty Gaming" href="/casino/providers/trusty-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bGCGDM" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1730">
                                <a className="cvZxxb" aria-label="Ace Roll" href="/casino/providers/ace-roll">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 gQkRBy" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1733">
                                <a className="cvZxxb" aria-label="NowNow Gaming" href="/casino/providers/nownow-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bnwTIp" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1736">
                                <a className="cvZxxb" aria-label="Bitpunch" href="/casino/providers/bitpunch">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">BITPUNCH</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1740">
                                <a className="cvZxxb" aria-label="Black Coffee Studios" href="/casino/providers/black-coffee-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">BLACK COFFEE STUDIOS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1744">
                                <a className="cvZxxb" aria-label="Evoslot" href="/casino/providers/evoslot">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">EVOSLOT</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1748">
                                <a className="cvZxxb" aria-label="EGT Digital" href="/casino/providers/egt-digital">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bXulHt" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1751">
                                <a className="cvZxxb" aria-label="1x2 Gaming" href="/casino/providers/1-x2-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 cJNtIo" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1754">
                                <a className="cvZxxb" aria-label="Jinx Gaming" href="/casino/providers/jinx-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 bPIDCy" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1757">
                                <a className="cvZxxb" aria-label="Creative City" href="/casino/providers/creative-city">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">CREATIVE CITY</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1761">
                                <a className="cvZxxb" aria-label="Foxhound Games" href="/casino/providers/foxhound-games">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 edNYMw" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1764">
                                <a className="cvZxxb" aria-label="One More Studios" href="/casino/providers/one-more-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">ONE MORE STUDIOS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1768">
                                <a className="cvZxxb" aria-label="Hotspot Gaming" href="/casino/providers/hotspot-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">HOTSPOT GAMING</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1772">
                                <a className="cvZxxb" aria-label="GoodTimes Studios" href="/casino/providers/goodtimes-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kVjnNk" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1775">
                                <a className="cvZxxb" aria-label="Divine Studios" href="/casino/providers/divine-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">DIVINE STUDIOS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1779">
                                <a className="cvZxxb" aria-label="Print Studios" href="/casino/providers/print-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">PRINT STUDIOS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1783">
                                <a className="cvZxxb" aria-label="EXCO" href="/casino/providers/exco">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 dHxmsC" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1786">
                                <a className="cvZxxb" aria-label="Pineapple Play" href="/casino/providers/pineapple-play">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ovotf" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1789">
                                <a className="cvZxxb" aria-label="Memory Lane" href="/casino/providers/memory-lane">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">MEMORY LANE</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1793">
                                <a className="cvZxxb" aria-label="Aloha Gaming" href="/casino/providers/aloha-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 jNNvlr" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1796">
                                <a className="cvZxxb" aria-label="Heatcheck" href="/casino/providers/heatcheck">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">HEATCHECK</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1800">
                                <a className="cvZxxb" aria-label="Provably Random" href="/casino/providers/provably-random">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 fQTUOB" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1803">
                                <a className="cvZxxb" aria-label="Madhatgames" href="/casino/providers/madhatgames">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 jUVmVc" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1806">
                                <a className="cvZxxb" aria-label="Meta Gaming" href="/casino/providers/meta-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">META GAMING</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1810">
                                <a className="cvZxxb" aria-label="Animo Studios" href="/casino/providers/animo-studios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 jEohlO" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1813">
                                <a className="cvZxxb" aria-label="Pocket Change" href="/casino/providers/pocket-change">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">POCKET CHANGE</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1817">
                                <a className="cvZxxb" aria-label="Koala" href="/casino/providers/koala">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 hPkrCu" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1820">
                                <a className="cvZxxb" aria-label="Killshot" href="/casino/providers/killshot">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">KILLSHOT</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1824">
                                <a className="cvZxxb" aria-label="Bad Decision Gaming" href="/casino/providers/bad-decision-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 eqoIVE" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1827">
                                <a className="cvZxxb" aria-label="Trifecta" href="/casino/providers/trifecta">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">TRIFECTA</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1831">
                                <a className="cvZxxb" aria-label="Mercy Labs" href="/casino/providers/mercy-labs">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">MERCY LABS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1835">
                                <a className="cvZxxb" aria-label="Knockout Labs" href="/casino/providers/knockout-labs">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">KNOCKOUT LABS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1839">
                                <a className="cvZxxb" aria-label="Rabbit Gaming" href="/casino/providers/rabbit-gaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">RABBIT GAMING</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1843">
                                <a className="cvZxxb" aria-label="Reelistic" href="/casino/providers/reelistic">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">REELISTIC</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1847">
                                <a className="cvZxxb" aria-label="Zerplaay Games" href="/casino/providers/zerplaay-games">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 kDEWdg" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1850">
                                <a className="cvZxxb" aria-label="Maxxi Labs" href="/casino/providers/maxxi-labs">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 LyCdD" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1853">
                                <a className="cvZxxb" aria-label="Chaos Clinic" href="/casino/providers/chaos-clinic">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 cbbFGg" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1856">
                                <a className="cvZxxb" aria-label="BGaming" href="/casino/providers/bgaming">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ibhWIz" />
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1859">
                                <a className="cvZxxb" aria-label="Butter" href="/casino/providers/butter">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">BUTTER</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1863">
                                <a className="cvZxxb" aria-label="Lucky Labs" href="/casino/providers/lucky-labs">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">LUCKY LABS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1867">
                                <a className="cvZxxb" aria-label="Elevation" href="/casino/providers/elevation">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">ELEVATION</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1871">
                                <a className="cvZxxb" aria-label="Spinify" href="/casino/providers/spinify">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">SPINIFY</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1875">
                                <a className="cvZxxb" aria-label="Beasthand" href="/casino/providers/beasthand">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">BEASTHAND</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1879">
                                <a className="cvZxxb" aria-label="Voidstudios" href="/casino/providers/voidstudios">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">VOIDSTUDIOS</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1883">
                                <a className="cvZxxb" aria-label="Freaky Lab" href="/casino/providers/freaky-lab">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">FREAKY LAB</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1887">
                                <a className="cvZxxb" aria-label="Paperclip" href="/casino/providers/paperclip">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">PAPERCLIP</p>
                                  </div>
                                </a>
                              </div>
                              <div style={{ width: "164.571px", marginRight: "10px" }} className={isMobile ? "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 eguBMn" : "swiper-slide SliderV4Swiperstyled__StyledSwiperSlide-sc-nkm7qv-2 jGFwtu"} data-site-import-responsive="1891">
                                <a className="cvZxxb" aria-label="Valkyrie" href="/casino/providers/valkyrie">
                                  <div className="ProvidersSectionstyled__ItemSurface-sc-dg4q03-0 ikLyCi">
                                    <p className="daxMsp eOKYUx">VALKYRIE</p>
                                  </div>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <ImportedSection35DaysOfGamdom />
                      <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 eaOyxW eqMFgL">
                        <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 hmCpiJ jfjchY cMcImk items-center">
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 iYlZrS TabsV4styled__TabsWrapper-sc-1fnt6ft-0 jCLMTA items-center [scrollbar-width:none]">
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 exOofJ dbBSMQ">
                              <div className={isMobile ? "StackV4__StackV4Styled-sc-1xrrrtf-0 cCbjTh TabsV4styled__TabsOuterWrapper-sc-1fnt6ft-4 bNXkGm" : "StackV4__StackV4Styled-sc-1xrrrtf-0 cCbjTh TabsV4styled__TabsOuterWrapper-sc-1fnt6ft-4 fpomfA"}>
                                <div className="KOCkj" role="tablist" aria-orientation="horizontal">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 ffFNlN bGYbRa">
                                    <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG cDBrXq" />
                                    <div className="TabsV4styled__TabButton-sc-1fnt6ft-5 cEmPwj" data-selected="true" role="tab" aria-selected="true" tabIndex={0}>
                                      <p className="lagWgy ghyWRg">Live Bets</p>
                                    </div>
                                    <div className="TabsV4styled__TabButton-sc-1fnt6ft-5 cEmPwj" role="tab" aria-selected="false" tabIndex={-1}>
                                      <p className="hOwdez kMjeSK">High Rollers</p>
                                    </div>
                                    <div className="TabsV4styled__TabButton-sc-1fnt6ft-5 cEmPwj" role="tab" aria-selected="false" tabIndex={-1}>
                                      <p className="hOwdez kMjeSK">Lucky Wins</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 gzXpot cqakDn items-center">
                            <p className="cdyKHM">14,296,716,265</p>
                            <p className="cdyKHM">Total Bets</p>
                          </div>
                          <div className="hYGctT">
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fqJHhR">
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa">
                                <button className="jdtBYX bOssdL items-center [box-shadow:rgba(0,0,0,0.25)_0px_3px_5.9px_0px,rgba(255,255,255,0.03)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] cursor-pointer isolate tracking-[0px] no-underline [-webkit-tap-highlight-color:transparent]" id="react-aria1877863606-_r_1a_" type="button" tabIndex={0} data-react-aria-pressable="true" aria-label="Rows to show" aria-labelledby="react-aria1877863606-_r_1f_ react-aria1877863606-_r_1a_" aria-haspopup="listbox" aria-expanded="false">
                                  <span className="iVfSRS" id="react-aria1877863606-_r_1f_">10</span>
                                  <span className="lCWdU" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                            <div style={{ border: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", height: "1px", margin: "-1px", overflow: "hidden", padding: "0px", position: "fixed", width: "1px", whiteSpace: "nowrap", top: "0px", left: "0px" } as CSSProperties} aria-hidden="true">
                              <label id="bb-customSelect-5SVKO-label">
                                <div className="bb-custom-select-container bb-customSelect">
                                  <span className="bb-custom-select-opener" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-5SVKO-panel" aria-activedescendant="bb-customSelect-5SVKO-selectedOption" aria-labelledby="bb-customSelect-5SVKO-label" tabIndex={0}>
                                    <span>10</span>
                                  </span>
                                  <select tabIndex={-1} title="" defaultValue="10">
                                    <option value="" label=" "> </option>
                                    <option value="5">5</option>
                                    <option value="10">10</option>
                                    <option value="15">15</option>
                                    <option value="20">20</option>
                                  </select>
                                  <div className="bb-custom-select-panel" id="bb-customSelect-5SVKO-panel" role="listbox">
                                    <div className="bb-custom-select-option" role="option"> </div>
                                    <div className="bb-custom-select-option" role="option">5</div>
                                    <div className="bb-custom-select-option" role="option" id="bb-customSelect-5SVKO-selectedOption">10</div>
                                    <div className="bb-custom-select-option" role="option">15</div>
                                    <div className="bb-custom-select-option" role="option">20</div>
                                  </div>
                                </div>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="bpZFpe [contain:paint] [container:liveBetsFeed/inline-size]" data-site-import-desktop-variant="">
                          <table className="lbFIRW YZQZe table-fixed">
                            <thead>
                              <tr>
                                <th className="jTbSyk text-left normal-case">User</th>
                                <th className="jTbSyk text-left normal-case">Game</th>
                                <th className="jTbSyk text-left normal-case">Time</th>
                                <th className="jTbSyk text-left normal-case">Bet</th>
                                <th className="btqPgh text-left normal-case">Multiplier</th>
                                <th className="jTbSyk text-left normal-case">
                                  <div className="SharedTableCellsstyled__PayoutContainer-sc-141l5cl-1 bghQFR items-center">
                                    <span className="eunAbi">Payout</span>
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <img className="guuJcM" alt="" height="18" width="18" src="/site-assets/633706c44320bf58-cc9da0df814a4db1a8556094caa6cd1f.png" />
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 bdcGUq no-underline text-ellipsis transition-opacity duration-200">Hidden user</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M16.8599 4.31172H7.14C5.57496 4.31172 4.31172 5.57496 4.31172 7.14V16.86C4.31172 18.4249 5.57496 19.6883 7.14 19.6883H16.8599C18.425 19.6883 19.6883 18.4249 19.6883 16.86V7.14C19.6883 5.57496 18.425 4.31172 16.8599 4.31172ZM11.4533 14.7265C10.9614 14.7265 10.534 14.6298 10.2194 14.4685V13.3718C10.5017 13.5653 10.9452 13.7105 11.4694 13.7105C12.292 13.7105 12.9048 13.3073 13.0258 12.1219C12.687 12.4283 12.2194 12.6058 11.6629 12.6058C10.4936 12.6058 9.7356 11.8961 9.7356 10.7833C9.7356 9.82368 10.4694 8.88828 11.8806 8.88828C13.2838 8.88828 14.1467 9.83976 14.1467 11.6542C14.1467 13.5008 13.2193 14.7265 11.4533 14.7265ZM11.8888 9.864C11.2436 9.864 10.8808 10.2188 10.8808 10.7914C10.8808 11.3639 11.2517 11.6945 11.8888 11.6945C12.5419 11.6945 12.9451 11.3396 12.9451 10.7591V10.7429C12.7758 10.0897 12.4048 9.864 11.8888 9.864Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Keno</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-0">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$1.20</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 bvgPKs clear-both float-left">x0.00</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 cFgGSP text-start">$0.00</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 121" src="/site-assets/b171d4402b744a55-97e8eb7cfeab77e78d2002859ecdf7c7.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">Pinguinz12</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M16.8599 4.31172H7.14C5.57496 4.31172 4.31172 5.57496 4.31172 7.14V16.86C4.31172 18.4249 5.57496 19.6883 7.14 19.6883H16.8599C18.425 19.6883 19.6883 18.4249 19.6883 16.86V7.14C19.6883 5.57496 18.425 4.31172 16.8599 4.31172ZM11.4533 14.7265C10.9614 14.7265 10.534 14.6298 10.2194 14.4685V13.3718C10.5017 13.5653 10.9452 13.7105 11.4694 13.7105C12.292 13.7105 12.9048 13.3073 13.0258 12.1219C12.687 12.4283 12.2194 12.6058 11.6629 12.6058C10.4936 12.6058 9.7356 11.8961 9.7356 10.7833C9.7356 9.82368 10.4694 8.88828 11.8806 8.88828C13.2838 8.88828 14.1467 9.83976 14.1467 11.6542C14.1467 13.5008 13.2193 14.7265 11.4533 14.7265ZM11.8888 9.864C11.2436 9.864 10.8808 10.2188 10.8808 10.7914C10.8808 11.3639 11.2517 11.6945 11.8888 11.6945C12.5419 11.6945 12.9451 11.3396 12.9451 10.7591V10.7429C12.7758 10.0897 12.4048 9.864 11.8888 9.864Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Keno</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-1">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$30.35</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x1.60</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$48.55</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 93" src="/site-assets/34dc1e42d0fadb10-616d968b30f3eb78cd85227b94daa0f4.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">nykel_s23</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M11.6657 8.48836C9.02804 7.70533 7.83686 8.90052 7.463 9.83155C7.38442 10.0272 7.20603 10.1768 6.99516 10.1768H5.89039C5.3749 10.1768 4.96713 9.74038 5.00209 9.22607L5.2918 4.96406C5.32356 4.49685 5.71181 4.1341 6.1801 4.1341H6.64807C7.13979 4.1341 7.53841 4.53271 7.53841 5.02444V5.0581C8.143 4.35082 10.0845 3.27848 13.0139 4.64743C14.7852 5.60335 16.3332 5.23505 17.0885 4.75688C17.3109 4.61611 17.6241 4.60356 17.8102 4.78967L18.739 5.71851C19.0908 6.07031 19.0833 6.64205 18.7407 7.0027C14.5676 11.3939 13.5734 16.2066 13.4899 19.087C13.4752 19.5928 13.0728 20.0131 12.5667 20.0131H8.53907C8.07174 20.0131 7.68031 19.65 7.67737 19.1826C7.64154 13.4739 11.4796 9.84176 13.4943 8.70446C13.013 8.71951 12.0747 8.56666 11.6657 8.48836Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Peking Luck</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-2">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/73372d2fc54e2b7a-31fa42f4256f7708a1b43eb3242e6a8b.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$0.50</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x6.80</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/73372d2fc54e2b7a-31fa42f4256f7708a1b43eb3242e6a8b.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$3.40</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <img className="guuJcM" alt="" height="18" width="18" src="/site-assets/633706c44320bf58-cc9da0df814a4db1a8556094caa6cd1f.png" />
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 bdcGUq no-underline text-ellipsis transition-opacity duration-200">Hidden user</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M12 3.43295C7.26864 3.43295 3.43296 7.26863 3.43296 12C3.43296 16.7314 7.26864 20.567 12 20.567C16.7315 20.567 20.567 16.7314 20.567 12C20.567 7.26863 16.7315 3.43295 12 3.43295ZM14.9173 12C14.9173 12.6149 14.7271 13.1852 14.4024 13.6556L15.6738 14.927L15.6695 14.9314C15.8083 14.9132 15.9536 14.929 16.0932 14.9839C16.5325 15.1572 16.7482 15.6539 16.5749 16.0932C16.4016 16.5325 15.905 16.7482 15.4657 16.5749C15.0935 16.4281 14.8819 16.0492 14.9314 15.6695L14.927 15.6738L13.6556 14.4024C13.1852 14.7271 12.6149 14.9173 12 14.9173C11.3851 14.9173 10.8148 14.7271 10.3444 14.4024L9.07296 15.6738L9.06864 15.6695C9.08676 15.8083 9.07104 15.9536 9.01608 16.0932C8.8428 16.5325 8.34612 16.7482 7.9068 16.5749C7.46748 16.4016 7.25184 15.905 7.42512 15.4657C7.57188 15.0935 7.95084 14.8819 8.33052 14.9314L8.3262 14.927L9.59772 13.6556C9.27288 13.1852 9.08268 12.6149 9.08268 12C9.08268 11.3851 9.27288 10.8148 9.59772 10.3444L8.32296 9.06959C8.1864 9.08627 8.04384 9.07007 7.9068 9.01607C7.46748 8.84279 7.25184 8.34611 7.42512 7.90679C7.5984 7.46747 8.09496 7.25183 8.53428 7.42511C8.90412 7.57091 9.11544 7.94591 9.06972 8.32295L10.3444 9.59759C10.8148 9.27287 11.3851 9.08267 12 9.08267C12.6149 9.08267 13.1852 9.27287 13.6556 9.59771L14.9304 8.32295C14.9137 8.18639 14.9299 8.04383 14.9839 7.90679C15.1572 7.46747 15.6539 7.25183 16.0932 7.42511C16.5325 7.59839 16.7482 8.09495 16.5749 8.53427C16.4291 8.90411 16.0541 9.11543 15.677 9.06959L14.4023 10.3444C14.7271 10.8148 14.9173 11.3851 14.9173 12Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Roulette</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-3">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/25c47c61cf166f35-71bdfc7846c872c635b237cf456661e8.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$4.50</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 bvgPKs clear-both float-left">x0.00</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/25c47c61cf166f35-71bdfc7846c872c635b237cf456661e8.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 cFgGSP text-start">$0.00</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 49" src="/site-assets/c932fa7bf835307a-5971b2ac47036310695b7b6cfeab472c.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">LordSaosin</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M17.9719 4.4436H6.02808C5.15304 4.4436 4.4436 5.15304 4.4436 6.02808V17.9719C4.4436 18.847 5.15304 19.5564 6.02808 19.5564H17.9719C18.847 19.5564 19.5564 18.847 19.5564 17.9719V6.02808C19.5564 5.15304 18.847 4.4436 17.9719 4.4436ZM10.266 16.0639C9.62256 16.7072 8.57953 16.7072 7.93608 16.0639C7.29277 15.4205 7.29277 14.3774 7.93608 13.734C8.57953 13.0907 9.62256 13.0907 10.266 13.734C10.9093 14.3774 10.9093 15.4205 10.266 16.0639ZM16.0639 10.266C15.4205 10.9093 14.3774 10.9093 13.734 10.266C13.0907 9.62256 13.0907 8.57952 13.734 7.93608C14.3774 7.29276 15.4205 7.29276 16.0639 7.93608C16.7072 8.57952 16.7072 9.62256 16.0639 10.266Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Dice</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-4">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$0.10</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x33.00</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$3.30</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 49" src="/site-assets/c932fa7bf835307a-5971b2ac47036310695b7b6cfeab472c.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">Chrisrfer20</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M6.146 14.9827C6.09072 14.9102 6.03784 14.8365 5.98735 14.7617C5.79258 14.0232 5.74004 13.2599 5.82404 12.5125C5.9812 11.1139 6.61669 9.77113 7.69449 8.75066V8.75066C7.85359 8.60022 8.0226 8.45616 8.20074 8.32042C8.87144 7.80984 9.62113 7.45643 10.387 7.26713C11.0601 7.08079 11.7536 7.02814 12.4392 7.09025C12.4423 7.09048 12.4454 7.0907 12.4485 7.09105C12.6652 7.1086 12.881 7.138 13.0945 7.1788C13.6789 7.29049 14.2478 7.48788 14.781 7.76847C14.8566 7.80814 14.9316 7.84973 15.0057 7.8927C15.0649 7.96188 15.1225 8.03311 15.1781 8.10628C16.9119 10.3835 16.2955 13.7688 13.8013 15.6677C11.3071 17.5666 7.87969 17.26 6.146 14.9827Z" fill="#65758C" />
                                        <path d="M15.6309 18.0799C14.0057 19.3172 11.9524 19.6173 10.1391 19.0555C9.92942 18.9952 9.72439 18.9231 9.52438 18.8395C9.09415 18.6599 8.6866 18.4269 8.304 18.1436C8.18901 18.0621 8.07652 17.9755 7.967 17.8841C7.81246 17.7554 7.66361 17.6172 7.52104 17.4704C7.35009 17.2944 7.18837 17.1061 7.03713 16.9076C6.72486 16.4973 6.4723 16.0602 6.27798 15.6068C6.30386 15.6428 6.3303 15.6785 6.35731 15.7139C8.17499 18.1014 11.7682 18.4229 14.3832 16.4321C16.9981 14.4413 17.6444 10.892 15.8267 8.50459C15.7993 8.46835 15.7713 8.43268 15.743 8.39746C16.1289 8.70586 16.4835 9.06634 16.7966 9.47754C18.8521 12.1776 18.331 16.0243 15.6309 18.0799Z" fill="#65758C" />
                                        <g opacity="0.7">
                                          <path d="M4.63373 21.5281C5.53601 21.5281 6.26746 20.7967 6.26746 19.8944C6.26746 18.9921 5.53601 18.2607 4.63373 18.2607C3.73145 18.2607 3 18.9921 3 19.8944C3 20.7967 3.73145 21.5281 4.63373 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M19.3663 21.5281C20.2686 21.5281 21 20.7967 21 19.8944C21 18.9921 20.2686 18.2607 19.3663 18.2607C18.464 18.2607 17.7325 18.9921 17.7325 19.8944C17.7325 20.7967 18.464 21.5281 19.3663 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M11.9201 5.73935C12.8224 5.73935 13.5539 5.00791 13.5539 4.10562C13.5539 3.20334 12.8224 2.47189 11.9201 2.47189C11.0178 2.47189 10.2864 3.20334 10.2864 4.10562C10.2864 5.00791 11.0178 5.73935 11.9201 5.73935Z" fill="#65758C" />
                                        </g>
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Plinko</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-5">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/5ac244a77b16adf8-2f6d7c85bff6747552e16763402c731d.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$0.10</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x18.00</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/5ac244a77b16adf8-2f6d7c85bff6747552e16763402c731d.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$1.80</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 83" src="/site-assets/99cd12f8b404fae3-7adbcc956998365f8270829efaf82378.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">ScottR0110</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M16.8599 4.31172H7.14C5.57496 4.31172 4.31172 5.57496 4.31172 7.14V16.86C4.31172 18.4249 5.57496 19.6883 7.14 19.6883H16.8599C18.425 19.6883 19.6883 18.4249 19.6883 16.86V7.14C19.6883 5.57496 18.425 4.31172 16.8599 4.31172ZM11.4533 14.7265C10.9614 14.7265 10.534 14.6298 10.2194 14.4685V13.3718C10.5017 13.5653 10.9452 13.7105 11.4694 13.7105C12.292 13.7105 12.9048 13.3073 13.0258 12.1219C12.687 12.4283 12.2194 12.6058 11.6629 12.6058C10.4936 12.6058 9.7356 11.8961 9.7356 10.7833C9.7356 9.82368 10.4694 8.88828 11.8806 8.88828C13.2838 8.88828 14.1467 9.83976 14.1467 11.6542C14.1467 13.5008 13.2193 14.7265 11.4533 14.7265ZM11.8888 9.864C11.2436 9.864 10.8808 10.2188 10.8808 10.7914C10.8808 11.3639 11.2517 11.6945 11.8888 11.6945C12.5419 11.6945 12.9451 11.3396 12.9451 10.7591V10.7429C12.7758 10.0897 12.4048 9.864 11.8888 9.864Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Keno</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-6">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$6.97</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 bvgPKs clear-both float-left">x0.00</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 cFgGSP text-start">$0.00</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 101" src="/site-assets/0960633faee99243-d5244435c27babab4d6a78a94cb6159a.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">®Raul_inR</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M11.6657 8.48836C9.02804 7.70533 7.83686 8.90052 7.463 9.83155C7.38442 10.0272 7.20603 10.1768 6.99516 10.1768H5.89039C5.3749 10.1768 4.96713 9.74038 5.00209 9.22607L5.2918 4.96406C5.32356 4.49685 5.71181 4.1341 6.1801 4.1341H6.64807C7.13979 4.1341 7.53841 4.53271 7.53841 5.02444V5.0581C8.143 4.35082 10.0845 3.27848 13.0139 4.64743C14.7852 5.60335 16.3332 5.23505 17.0885 4.75688C17.3109 4.61611 17.6241 4.60356 17.8102 4.78967L18.739 5.71851C19.0908 6.07031 19.0833 6.64205 18.7407 7.0027C14.5676 11.3939 13.5734 16.2066 13.4899 19.087C13.4752 19.5928 13.0728 20.0131 12.5667 20.0131H8.53907C8.07174 20.0131 7.68031 19.65 7.67737 19.1826C7.64154 13.4739 11.4796 9.84176 13.4943 8.70446C13.013 8.71951 12.0747 8.56666 11.6657 8.48836Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Sugar Rush 1000</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-7">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$0.36</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x9.75</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$3.50</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 1" src="/site-assets/343a5576ce67b231-63a6e5a4c59f8eca8f62d85897810f23.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">hfhgjg6554</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M16.8599 4.31172H7.14C5.57496 4.31172 4.31172 5.57496 4.31172 7.14V16.86C4.31172 18.4249 5.57496 19.6883 7.14 19.6883H16.8599C18.425 19.6883 19.6883 18.4249 19.6883 16.86V7.14C19.6883 5.57496 18.425 4.31172 16.8599 4.31172ZM11.4533 14.7265C10.9614 14.7265 10.534 14.6298 10.2194 14.4685V13.3718C10.5017 13.5653 10.9452 13.7105 11.4694 13.7105C12.292 13.7105 12.9048 13.3073 13.0258 12.1219C12.687 12.4283 12.2194 12.6058 11.6629 12.6058C10.4936 12.6058 9.7356 11.8961 9.7356 10.7833C9.7356 9.82368 10.4694 8.88828 11.8806 8.88828C13.2838 8.88828 14.1467 9.83976 14.1467 11.6542C14.1467 13.5008 13.2193 14.7265 11.4533 14.7265ZM11.8888 9.864C11.2436 9.864 10.8808 10.2188 10.8808 10.7914C10.8808 11.3639 11.2517 11.6945 11.8888 11.6945C12.5419 11.6945 12.9451 11.3396 12.9451 10.7591V10.7429C12.7758 10.0897 12.4048 9.864 11.8888 9.864Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Keno</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-8">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/25c47c61cf166f35-71bdfc7846c872c635b237cf456661e8.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$0.50</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x2.20</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/25c47c61cf166f35-71bdfc7846c872c635b237cf456661e8.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$1.10</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <div className="UserLinkV4styled__ModalTrigger-sc-n8kek9-0 jAuOEl text-ellipsis">
                                    <div className="sgJDn items-center">
                                      <div className="iqijMx">
                                        <div className="cwJkrN items-center">
                                          <img className="jcwDsk" alt="Level 96" src="/site-assets/d3a943c970d3c8c6-9b642deb8b8c35642ee702b303ef8600.png" />
                                        </div>
                                      </div>
                                      <p className="hvriwB SharedTableCellsstyled__UserNameStyled-sc-141l5cl-7 gjOyJI no-underline text-ellipsis transition-opacity duration-200">scs 2</p>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M17.9719 4.4436H6.02808C5.15304 4.4436 4.4436 5.15304 4.4436 6.02808V17.9719C4.4436 18.847 5.15304 19.5564 6.02808 19.5564H17.9719C18.847 19.5564 19.5564 18.847 19.5564 17.9719V6.02808C19.5564 5.15304 18.847 4.4436 17.9719 4.4436ZM10.266 16.0639C9.62256 16.7072 8.57953 16.7072 7.93608 16.0639C7.29277 15.4205 7.29277 14.3774 7.93608 13.734C8.57953 13.0907 9.62256 13.0907 10.266 13.734C10.9093 14.3774 10.9093 15.4205 10.266 16.0639ZM16.0639 10.266C15.4205 10.9093 14.3774 10.9093 13.734 10.266C13.0907 9.62256 13.0907 8.57952 13.734 7.93608C14.3774 7.29276 15.4205 7.29276 16.0639 7.93608C16.7072 8.57952 16.7072 9.62256 16.0639 10.266Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Dice</p>
                                  </button>
                                </td>
                                <td>
                                  <p className="hvriwB" data-testid="general-stats-time-9">04:01 AM</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="hvriwB SharedTableCellsstyled__AmountValue-sc-141l5cl-11">$1.60</p>
                                  </div>
                                </td>
                                <td>
                                  <p className="ccvbBl SharedTableCellsstyled__Multiplier-sc-141l5cl-4 gsKOUV clear-both float-left">x2.00</p>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$3.20</p>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="bpZFpe [contain:paint] [container:liveBetsFeed/inline-size]" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                          <table className="kkpqz iDFrYo table-fixed">
                            <thead>
                              <tr>
                                <th className="jTbSyk text-left normal-case">Game</th>
                                <th className="jTbSyk text-left normal-case">
                                  <div className="SharedTableCellsstyled__PayoutContainer-sc-141l5cl-1 bghQFR items-center">
                                    <span className="eunAbi">Payout</span>
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M6.146 14.9827C6.09072 14.9102 6.03784 14.8365 5.98735 14.7617C5.79258 14.0232 5.74004 13.2599 5.82404 12.5125C5.9812 11.1139 6.61669 9.77113 7.69449 8.75066V8.75066C7.85359 8.60022 8.0226 8.45616 8.20074 8.32042C8.87144 7.80984 9.62113 7.45643 10.387 7.26713C11.0601 7.08079 11.7536 7.02814 12.4392 7.09025C12.4423 7.09048 12.4454 7.0907 12.4485 7.09105C12.6652 7.1086 12.881 7.138 13.0945 7.1788C13.6789 7.29049 14.2478 7.48788 14.781 7.76847C14.8566 7.80814 14.9316 7.84973 15.0057 7.8927C15.0649 7.96188 15.1225 8.03311 15.1781 8.10628C16.9119 10.3835 16.2955 13.7688 13.8013 15.6677C11.3071 17.5666 7.87969 17.26 6.146 14.9827Z" fill="#65758C" />
                                        <path d="M15.6309 18.0799C14.0057 19.3172 11.9524 19.6173 10.1391 19.0555C9.92942 18.9952 9.72439 18.9231 9.52438 18.8395C9.09415 18.6599 8.6866 18.4269 8.304 18.1436C8.18901 18.0621 8.07652 17.9755 7.967 17.8841C7.81246 17.7554 7.66361 17.6172 7.52104 17.4704C7.35009 17.2944 7.18837 17.1061 7.03713 16.9076C6.72486 16.4973 6.4723 16.0602 6.27798 15.6068C6.30386 15.6428 6.3303 15.6785 6.35731 15.7139C8.17499 18.1014 11.7682 18.4229 14.3832 16.4321C16.9981 14.4413 17.6444 10.892 15.8267 8.50459C15.7993 8.46835 15.7713 8.43268 15.743 8.39746C16.1289 8.70586 16.4835 9.06634 16.7966 9.47754C18.8521 12.1776 18.331 16.0243 15.6309 18.0799Z" fill="#65758C" />
                                        <g opacity="0.7">
                                          <path d="M4.63373 21.5281C5.53601 21.5281 6.26746 20.7967 6.26746 19.8944C6.26746 18.9921 5.53601 18.2607 4.63373 18.2607C3.73145 18.2607 3 18.9921 3 19.8944C3 20.7967 3.73145 21.5281 4.63373 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M19.3663 21.5281C20.2686 21.5281 21 20.7967 21 19.8944C21 18.9921 20.2686 18.2607 19.3663 18.2607C18.464 18.2607 17.7325 18.9921 17.7325 19.8944C17.7325 20.7967 18.464 21.5281 19.3663 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M11.9201 5.73935C12.8224 5.73935 13.5539 5.00791 13.5539 4.10562C13.5539 3.20334 12.8224 2.47189 11.9201 2.47189C11.0178 2.47189 10.2864 3.20334 10.2864 4.10562C10.2864 5.00791 11.0178 5.73935 11.9201 5.73935Z" fill="#65758C" />
                                        </g>
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Plinko</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$1.98</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M16.8599 4.31172H7.14C5.57496 4.31172 4.31172 5.57496 4.31172 7.14V16.86C4.31172 18.4249 5.57496 19.6883 7.14 19.6883H16.8599C18.425 19.6883 19.6883 18.4249 19.6883 16.86V7.14C19.6883 5.57496 18.425 4.31172 16.8599 4.31172ZM11.4533 14.7265C10.9614 14.7265 10.534 14.6298 10.2194 14.4685V13.3718C10.5017 13.5653 10.9452 13.7105 11.4694 13.7105C12.292 13.7105 12.9048 13.3073 13.0258 12.1219C12.687 12.4283 12.2194 12.6058 11.6629 12.6058C10.4936 12.6058 9.7356 11.8961 9.7356 10.7833C9.7356 9.82368 10.4694 8.88828 11.8806 8.88828C13.2838 8.88828 14.1467 9.83976 14.1467 11.6542C14.1467 13.5008 13.2193 14.7265 11.4533 14.7265ZM11.8888 9.864C11.2436 9.864 10.8808 10.2188 10.8808 10.7914C10.8808 11.3639 11.2517 11.6945 11.8888 11.6945C12.5419 11.6945 12.9451 11.3396 12.9451 10.7591V10.7429C12.7758 10.0897 12.4048 9.864 11.8888 9.864Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Keno</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 cFgGSP text-start">$0.00</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M12.0001 4.44841C12.0001 4.44841 9.82272 6.68139 7.78543 8.56092C5.99445 10.2132 4.31173 11.3893 4.31173 13.3341C4.31173 15.3959 6.07471 17.0672 8.24949 17.0672C10.0254 17.0672 12.0001 15.592 12.0001 15.592C12.0001 15.592 13.9746 17.0672 15.7506 17.0672C17.9253 17.0672 19.6883 15.3959 19.6883 13.3341C19.6883 11.3327 17.9062 10.0926 16.0581 8.41773C14.0675 6.61374 12.0001 4.44841 12.0001 4.44841Z" fill="#65758C" />
                                        <g opacity="0.7">
                                          <path d="M9.75324 19.5516C11.2511 19.082 12.7489 19.0819 14.2468 19.5516L12 15.6601L9.75324 19.5516Z" fill="#65758C" />
                                        </g>
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Blackjack</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$2.70</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M6.146 14.9827C6.09072 14.9102 6.03784 14.8365 5.98735 14.7617C5.79258 14.0232 5.74004 13.2599 5.82404 12.5125C5.9812 11.1139 6.61669 9.77113 7.69449 8.75066V8.75066C7.85359 8.60022 8.0226 8.45616 8.20074 8.32042C8.87144 7.80984 9.62113 7.45643 10.387 7.26713C11.0601 7.08079 11.7536 7.02814 12.4392 7.09025C12.4423 7.09048 12.4454 7.0907 12.4485 7.09105C12.6652 7.1086 12.881 7.138 13.0945 7.1788C13.6789 7.29049 14.2478 7.48788 14.781 7.76847C14.8566 7.80814 14.9316 7.84973 15.0057 7.8927C15.0649 7.96188 15.1225 8.03311 15.1781 8.10628C16.9119 10.3835 16.2955 13.7688 13.8013 15.6677C11.3071 17.5666 7.87969 17.26 6.146 14.9827Z" fill="#65758C" />
                                        <path d="M15.6309 18.0799C14.0057 19.3172 11.9524 19.6173 10.1391 19.0555C9.92942 18.9952 9.72439 18.9231 9.52438 18.8395C9.09415 18.6599 8.6866 18.4269 8.304 18.1436C8.18901 18.0621 8.07652 17.9755 7.967 17.8841C7.81246 17.7554 7.66361 17.6172 7.52104 17.4704C7.35009 17.2944 7.18837 17.1061 7.03713 16.9076C6.72486 16.4973 6.4723 16.0602 6.27798 15.6068C6.30386 15.6428 6.3303 15.6785 6.35731 15.7139C8.17499 18.1014 11.7682 18.4229 14.3832 16.4321C16.9981 14.4413 17.6444 10.892 15.8267 8.50459C15.7993 8.46835 15.7713 8.43268 15.743 8.39746C16.1289 8.70586 16.4835 9.06634 16.7966 9.47754C18.8521 12.1776 18.331 16.0243 15.6309 18.0799Z" fill="#65758C" />
                                        <g opacity="0.7">
                                          <path d="M4.63373 21.5281C5.53601 21.5281 6.26746 20.7967 6.26746 19.8944C6.26746 18.9921 5.53601 18.2607 4.63373 18.2607C3.73145 18.2607 3 18.9921 3 19.8944C3 20.7967 3.73145 21.5281 4.63373 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M19.3663 21.5281C20.2686 21.5281 21 20.7967 21 19.8944C21 18.9921 20.2686 18.2607 19.3663 18.2607C18.464 18.2607 17.7325 18.9921 17.7325 19.8944C17.7325 20.7967 18.464 21.5281 19.3663 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M11.9201 5.73935C12.8224 5.73935 13.5539 5.00791 13.5539 4.10562C13.5539 3.20334 12.8224 2.47189 11.9201 2.47189C11.0178 2.47189 10.2864 3.20334 10.2864 4.10562C10.2864 5.00791 11.0178 5.73935 11.9201 5.73935Z" fill="#65758C" />
                                        </g>
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Plinko</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/28b6fac6ead9569e-3191351225495ec41d1fd16b20cf8ca7.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$2.39</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M11.6657 8.48836C9.02804 7.70533 7.83686 8.90052 7.463 9.83155C7.38442 10.0272 7.20603 10.1768 6.99516 10.1768H5.89039C5.3749 10.1768 4.96713 9.74038 5.00209 9.22607L5.2918 4.96406C5.32356 4.49685 5.71181 4.1341 6.1801 4.1341H6.64807C7.13979 4.1341 7.53841 4.53271 7.53841 5.02444V5.0581C8.143 4.35082 10.0845 3.27848 13.0139 4.64743C14.7852 5.60335 16.3332 5.23505 17.0885 4.75688C17.3109 4.61611 17.6241 4.60356 17.8102 4.78967L18.739 5.71851C19.0908 6.07031 19.0833 6.64205 18.7407 7.0027C14.5676 11.3939 13.5734 16.2066 13.4899 19.087C13.4752 19.5928 13.0728 20.0131 12.5667 20.0131H8.53907C8.07174 20.0131 7.68031 19.65 7.67737 19.1826C7.64154 13.4739 11.4796 9.84176 13.4943 8.70446C13.013 8.71951 12.0747 8.56666 11.6657 8.48836Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Fire in the Hole 3</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$5.02</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M6.146 14.9827C6.09072 14.9102 6.03784 14.8365 5.98735 14.7617C5.79258 14.0232 5.74004 13.2599 5.82404 12.5125C5.9812 11.1139 6.61669 9.77113 7.69449 8.75066V8.75066C7.85359 8.60022 8.0226 8.45616 8.20074 8.32042C8.87144 7.80984 9.62113 7.45643 10.387 7.26713C11.0601 7.08079 11.7536 7.02814 12.4392 7.09025C12.4423 7.09048 12.4454 7.0907 12.4485 7.09105C12.6652 7.1086 12.881 7.138 13.0945 7.1788C13.6789 7.29049 14.2478 7.48788 14.781 7.76847C14.8566 7.80814 14.9316 7.84973 15.0057 7.8927C15.0649 7.96188 15.1225 8.03311 15.1781 8.10628C16.9119 10.3835 16.2955 13.7688 13.8013 15.6677C11.3071 17.5666 7.87969 17.26 6.146 14.9827Z" fill="#65758C" />
                                        <path d="M15.6309 18.0799C14.0057 19.3172 11.9524 19.6173 10.1391 19.0555C9.92942 18.9952 9.72439 18.9231 9.52438 18.8395C9.09415 18.6599 8.6866 18.4269 8.304 18.1436C8.18901 18.0621 8.07652 17.9755 7.967 17.8841C7.81246 17.7554 7.66361 17.6172 7.52104 17.4704C7.35009 17.2944 7.18837 17.1061 7.03713 16.9076C6.72486 16.4973 6.4723 16.0602 6.27798 15.6068C6.30386 15.6428 6.3303 15.6785 6.35731 15.7139C8.17499 18.1014 11.7682 18.4229 14.3832 16.4321C16.9981 14.4413 17.6444 10.892 15.8267 8.50459C15.7993 8.46835 15.7713 8.43268 15.743 8.39746C16.1289 8.70586 16.4835 9.06634 16.7966 9.47754C18.8521 12.1776 18.331 16.0243 15.6309 18.0799Z" fill="#65758C" />
                                        <g opacity="0.7">
                                          <path d="M4.63373 21.5281C5.53601 21.5281 6.26746 20.7967 6.26746 19.8944C6.26746 18.9921 5.53601 18.2607 4.63373 18.2607C3.73145 18.2607 3 18.9921 3 19.8944C3 20.7967 3.73145 21.5281 4.63373 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M19.3663 21.5281C20.2686 21.5281 21 20.7967 21 19.8944C21 18.9921 20.2686 18.2607 19.3663 18.2607C18.464 18.2607 17.7325 18.9921 17.7325 19.8944C17.7325 20.7967 18.464 21.5281 19.3663 21.5281Z" fill="#65758C" />
                                        </g>
                                        <g opacity="0.7">
                                          <path d="M11.9201 5.73935C12.8224 5.73935 13.5539 5.00791 13.5539 4.10562C13.5539 3.20334 12.8224 2.47189 11.9201 2.47189C11.0178 2.47189 10.2864 3.20334 10.2864 4.10562C10.2864 5.00791 11.0178 5.73935 11.9201 5.73935Z" fill="#65758C" />
                                        </g>
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Plinko</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/28b6fac6ead9569e-3191351225495ec41d1fd16b20cf8ca7.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 cFgGSP text-start">$0.24</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M11.6657 8.48836C9.02804 7.70533 7.83686 8.90052 7.463 9.83155C7.38442 10.0272 7.20603 10.1768 6.99516 10.1768H5.89039C5.3749 10.1768 4.96713 9.74038 5.00209 9.22607L5.2918 4.96406C5.32356 4.49685 5.71181 4.1341 6.1801 4.1341H6.64807C7.13979 4.1341 7.53841 4.53271 7.53841 5.02444V5.0581C8.143 4.35082 10.0845 3.27848 13.0139 4.64743C14.7852 5.60335 16.3332 5.23505 17.0885 4.75688C17.3109 4.61611 17.6241 4.60356 17.8102 4.78967L18.739 5.71851C19.0908 6.07031 19.0833 6.64205 18.7407 7.0027C14.5676 11.3939 13.5734 16.2066 13.4899 19.087C13.4752 19.5928 13.0728 20.0131 12.5667 20.0131H8.53907C8.07174 20.0131 7.68031 19.65 7.67737 19.1826C7.64154 13.4739 11.4796 9.84176 13.4943 8.70446C13.013 8.71951 12.0747 8.56666 11.6657 8.48836Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Wanted Boosted</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/9d9d3c348406d94a-5e9eaf7ea67671a601c01565b31a3fda.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$15.06</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M11.6657 8.48836C9.02804 7.70533 7.83686 8.90052 7.463 9.83155C7.38442 10.0272 7.20603 10.1768 6.99516 10.1768H5.89039C5.3749 10.1768 4.96713 9.74038 5.00209 9.22607L5.2918 4.96406C5.32356 4.49685 5.71181 4.1341 6.1801 4.1341H6.64807C7.13979 4.1341 7.53841 4.53271 7.53841 5.02444V5.0581C8.143 4.35082 10.0845 3.27848 13.0139 4.64743C14.7852 5.60335 16.3332 5.23505 17.0885 4.75688C17.3109 4.61611 17.6241 4.60356 17.8102 4.78967L18.739 5.71851C19.0908 6.07031 19.0833 6.64205 18.7407 7.0027C14.5676 11.3939 13.5734 16.2066 13.4899 19.087C13.4752 19.5928 13.0728 20.0131 12.5667 20.0131H8.53907C8.07174 20.0131 7.68031 19.65 7.67737 19.1826C7.64154 13.4739 11.4796 9.84176 13.4943 8.70446C13.013 8.71951 12.0747 8.56666 11.6657 8.48836Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Gates of Olympus 2500</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/25c47c61cf166f35-71bdfc7846c872c635b237cf456661e8.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$6.96</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M11.6657 8.48836C9.02804 7.70533 7.83686 8.90052 7.463 9.83155C7.38442 10.0272 7.20603 10.1768 6.99516 10.1768H5.89039C5.3749 10.1768 4.96713 9.74038 5.00209 9.22607L5.2918 4.96406C5.32356 4.49685 5.71181 4.1341 6.1801 4.1341H6.64807C7.13979 4.1341 7.53841 4.53271 7.53841 5.02444V5.0581C8.143 4.35082 10.0845 3.27848 13.0139 4.64743C14.7852 5.60335 16.3332 5.23505 17.0885 4.75688C17.3109 4.61611 17.6241 4.60356 17.8102 4.78967L18.739 5.71851C19.0908 6.07031 19.0833 6.64205 18.7407 7.0027C14.5676 11.3939 13.5734 16.2066 13.4899 19.087C13.4752 19.5928 13.0728 20.0131 12.5667 20.0131H8.53907C8.07174 20.0131 7.68031 19.65 7.67737 19.1826C7.64154 13.4739 11.4796 9.84176 13.4943 8.70446C13.013 8.71951 12.0747 8.56666 11.6657 8.48836Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Fire in the Hole 3</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/73372d2fc54e2b7a-31fa42f4256f7708a1b43eb3242e6a8b.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 cFgGSP text-start">$0.00</p>
                                  </div>
                                </td>
                              </tr>
                              <tr className={"ganoXw cursor-pointer [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} tabIndex={0}>
                                <td>
                                  <button className="SharedTableCellsstyled__GameButton-sc-141l5cl-5 iOUImO items-center cursor-pointer no-underline transition-opacity duration-150" type="button">
                                    <span className="hNziHS items-center" aria-hidden="true">
                                      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...({ focusable: "false" } as any)}>
                                        <path d="M16.8599 4.31172H7.14C5.57496 4.31172 4.31172 5.57496 4.31172 7.14V16.86C4.31172 18.4249 5.57496 19.6883 7.14 19.6883H16.8599C18.425 19.6883 19.6883 18.4249 19.6883 16.86V7.14C19.6883 5.57496 18.425 4.31172 16.8599 4.31172ZM11.4533 14.7265C10.9614 14.7265 10.534 14.6298 10.2194 14.4685V13.3718C10.5017 13.5653 10.9452 13.7105 11.4694 13.7105C12.292 13.7105 12.9048 13.3073 13.0258 12.1219C12.687 12.4283 12.2194 12.6058 11.6629 12.6058C10.4936 12.6058 9.7356 11.8961 9.7356 10.7833C9.7356 9.82368 10.4694 8.88828 11.8806 8.88828C13.2838 8.88828 14.1467 9.83976 14.1467 11.6542C14.1467 13.5008 13.2193 14.7265 11.4533 14.7265ZM11.8888 9.864C11.2436 9.864 10.8808 10.2188 10.8808 10.7914C10.8808 11.3639 11.2517 11.6945 11.8888 11.6945C12.5419 11.6945 12.9451 11.3396 12.9451 10.7591V10.7429C12.7758 10.0897 12.4048 9.864 11.8888 9.864Z" fill="#65758C" />
                                      </svg>
                                    </span>
                                    <p className="hvriwB SharedTableCellsstyled__GameName-sc-141l5cl-3 WGzPQ max-w-full text-ellipsis">Keno</p>
                                  </button>
                                </td>
                                <td>
                                  <div className="SharedTableCellsstyled__BetContainer-sc-141l5cl-2 OPFjL jHBGWd items-center">
                                    <img className="CurrencyIconV4styled__Image-sc-pr2icl-0 khJxKS" alt="currency" width="16" height="16" src="/site-assets/38717e9bc9998f99-a5fa5017b41243a3e96799136bc89296.png" />
                                    <p className="kQVXrq GeneralStatsstyled__Amount-sc-blvwlv-0 jSZzbZ text-start" data-win="true">$20.92</p>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <ImportedSectionGamdomCryptoCasinoSportsbook />
                      <div className="gCzeaA">
                        <div className="jfZVlR [@media(min-width:1036px)]:self-center [@media(min-width:1036px)]:isolate [@media(min-width:1036px)]:max-w-[calc(1280px)]" role="contentinfo">
                          <div className="hpWttw dIsNll items-center" />
                          <div className="bYNAqb [@media(min-width:1036px)]:items-center">
                            <div className="gUyaRv items-center">
                              <div className="fEkJVR">
                                <a className="FooterV4styled__LinkEl-sc-1tb82rw-17 jkThbk" href="/">
                                  <svg className="btNmDx" viewBox="0 0 180.48 33.3" role="img" aria-label="Gamdom Logo" {...({ focusable: "false" } as any)}>
                                    <path d="M13.99,0v11.75c-.25,0-.51.06-.74.16l-12.05,5.6s0,0-.01,0c-.12.05-.24.08-.36.08-.39,0-.75-.27-.82-.65,0-.04-.01-.09-.01-.14V6.89h0c0-.3.18-.58.46-.71l4.28-2.01h0s0,0,0,0v5.18l4.68-2.17.1-.05V2l4.08-1.91c.12-.06.25-.09.38-.09h0Z" fill="#00FF77" />
                                    <path d="M13.99,0h0c.13,0,.26.03.38.09l4.08,1.91v5.14l.1.05,4.68,2.17v-5.18h0s0,0,0,0l4.28,2.01c.28.13.46.41.46.71,0,0,0,0,0,0v9.9s0,.09-.01.14c-.07.38-.43.65-.82.65-.12,0-.24-.02-.36-.08,0,0,0,0-.01,0l-12.05-5.6c-.23-.1-.49-.16-.74-.16V0Z" fill="#01D363" />
                                    <path d="M13.99,16.35h0v16.95h0s-.03,0-.05,0c-.22,0-.45-.05-.65-.14l-8.7-3.9c-.24-.11-.4-.33-.42-.59,0-.02,0-.05,0-.07v-7.56c0-.28.17-.53.42-.65l8.7-3.89c.08-.04.17-.06.25-.09.15-.04.3-.06.45-.06h0Z" fill="#00FF77" />
                                    <path d="M13.99,16.35h0c.15,0,.3.02.45.06.09.02.17.05.25.09l8.7,3.89c.26.12.42.37.42.65v7.56s0,.05,0,.07c-.02.25-.18.48-.42.59l-8.7,3.9c-.2.09-.43.13-.65.14-.02,0-.03,0-.05,0h0v-16.95h0Z" fill="#01D363" />
                                    <g fill="#FFFFFF">
                                      <path d="M59.17,16.03h-10.19v4.06h5.3c-.08.75-.45,1.29-1.1,1.65-.73.4-1.85.6-3.32.6-1.03,0-1.91-.11-2.62-.34-.66-.22-1.21-.54-1.61-.98-.4-.42-.7-.96-.89-1.62-.19-.66-.28-1.47-.28-2.41s.09-1.75.28-2.41c.19-.67.48-1.21.89-1.63.4-.43.94-.76,1.61-.98.71-.23,1.59-.35,2.62-.35,1.34,0,2.41.21,3.18.62.41.21.72.48.93.79.22.35.33.75.33,1.22v.41h4.88v-.41c0-1.19-.31-2.28-.92-3.24-.42-.65-.97-1.22-1.63-1.7-.6-.43-1.3-.78-2.09-1.06-.71-.24-1.49-.42-2.31-.54-.73-.11-1.53-.16-2.36-.16-3.38,0-5.97.81-7.7,2.42-1.7,1.59-2.57,3.95-2.57,7.02,0,2.63.64,4.75,1.9,6.3h-.11l.78.72c1.73,1.59,4.32,2.4,7.7,2.4,1.78,0,3.35-.23,4.68-.69,1.67-.58,2.92-1.51,3.72-2.76.61-.95.92-2.03.92-3.22v-3.71Z" />
                                      <path d="M66.21,7.78l-7.63,18.43h5.23l1.21-3.11h7.77l1.21,3.11h5.23l-7.63-18.43h-5.39ZM71.22,19.03h-4.63l2.32-6,2.31,6Z" />
                                      <path d="M92.47 16.26 85.92 7.78 80.85 7.78 80.85 26.21 85.72 26.21 85.72 14.49 92.47 23.24 99.22 14.5 99.22 26.21 104.1 26.21 104.1 7.78 99.03 7.78 92.47 16.26Z" />
                                      <path d="M116.89,7.78h-9.81v18.43h9.81c3.41,0,6-.77,7.7-2.3,1.72-1.54,2.59-3.86,2.59-6.92s-.87-5.38-2.59-6.92c-1.7-1.52-4.29-2.3-7.7-2.3ZM122.29,17c0,.94-.09,1.74-.28,2.36-.19.64-.49,1.16-.88,1.56-.41.41-.95.71-1.62.91-.7.21-1.58.32-2.62.32h-4.92v-10.31h4.92c1.05,0,1.93.1,2.62.31.67.2,1.22.51,1.62.92.39.39.69.91.88,1.55.18.64.28,1.44.28,2.37Z" />
                                      <path d="M147.05,9.98c-.89-.8-2.02-1.41-3.33-1.81-1.3-.4-2.81-.6-4.5-.6s-3.2.2-4.5.6c-1.31.4-2.42,1.01-3.32,1.81-.9.8-1.59,1.8-2.04,2.98-.45,1.17-.68,2.53-.68,4.04s.23,2.88.68,4.04c.46,1.17,1.14,2.18,2.04,2.98.89.79,2,1.4,3.31,1.81h0c1.31.39,2.82.59,4.5.59s3.2-.2,4.5-.59c1.31-.4,2.43-1.01,3.33-1.81.9-.81,1.58-1.81,2.03-2.98.45-1.17.68-2.53.68-4.04s-.23-2.87-.68-4.04c-.45-1.18-1.13-2.19-2.03-2.98ZM144.88,17c0,.92-.11,1.72-.33,2.39-.21.66-.53,1.21-.97,1.63-.43.44-1.01.77-1.71.99-.73.23-1.62.34-2.66.34s-1.93-.11-2.66-.34c-.7-.22-1.27-.55-1.72-.99-.43-.42-.76-.97-.97-1.63-.21-.68-.31-1.46-.31-2.4s.11-1.73.31-2.39c.21-.66.53-1.21.97-1.63.44-.44,1.02-.77,1.71-.99.73-.23,1.62-.34,2.66-.34s1.93.11,2.66.34c.7.22,1.28.55,1.72.99.43.42.76.97.97,1.63.22.66.32,1.46.32,2.39Z" />
                                      <path d="M169.35 7.78 162.79 16.26 156.23 7.78 151.16 7.78 151.16 26.21 156.04 26.21 156.04 14.49 162.79 23.24 169.54 14.49 169.54 26.21 174.42 26.21 174.42 7.78 169.35 7.78Z" />
                                    </g>
                                  </svg>
                                </a>
                              </div>
                            </div>
                            <div className="kDusNM">
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 ikRFkF iEDYun items-center">
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://x.com/Gamdom" target="_blank">
                                  <svg className="eSzOzt" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="twitter" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path d="M19.905 16.4695L27.3512 8H25.5869L19.1184 15.3524L13.9558 8H8L15.8086 19.1192L8 28H9.76429L16.591 20.2338L22.0442 28H28L19.905 16.4695ZM17.4877 19.2168L16.6954 18.1089L10.4005 9.30146H13.1108L18.1925 16.412L18.9815 17.5199L25.5861 26.7619H22.8758L17.4877 19.2168Z" fill="white" />
                                  </svg>
                                </a>
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://t.me/+4bwX_xN4WDcwNDg8" target="_blank">
                                  <svg className="ihhsMN" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="telegram" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M19.044 23.2186L16.7861 25.3243C16.5097 25.5829 16.0598 25.3705 16.0853 24.9918C16.1559 23.9218 16.2656 22.2961 16.3391 21.3922C16.3509 21.2496 16.4705 21.0903 16.5842 20.987C19.2214 18.5873 21.8646 16.1935 24.5067 13.7977C24.6047 13.7092 24.7204 13.4909 24.6596 13.3758C24.591 13.246 24.2744 13.2853 24.1431 13.3679C20.7875 15.4883 17.4319 17.6078 14.0812 19.7351C13.8754 19.8649 13.6235 19.8964 13.3922 19.8216C12.0104 19.3761 10.6207 18.9542 9.23591 18.5155C8.9174 18.4142 8.53911 18.3139 8.50285 17.9176C8.46463 17.5035 8.81841 17.3068 9.1379 17.178C10.4257 16.6567 11.7222 16.1581 13.0168 15.6565C17.674 13.8557 22.331 12.056 26.9881 10.2562C27.144 10.1962 27.3517 10.1588 27.5144 10.1263C28.0025 10.028 28.4415 10.2739 28.4895 10.7695C28.5258 11.1325 28.4621 11.5367 28.3866 11.8956C27.4164 16.5269 26.4334 21.1562 25.4515 25.7865C25.1868 27.0375 24.5459 27.2745 23.5139 26.5103C22.184 25.5249 19.044 23.2186 19.044 23.2186Z" fill="white" />
                                  </svg>
                                </a>
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://www.youtube.com/@officialgamdom" target="_blank">
                                  <svg className="bBizdX" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="youtube" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path d="M11.2695 26.75L24.7311 18.0005L11.2695 9.25V26.75Z" fill="white" />
                                  </svg>
                                </a>
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://discord.gg/gamdom" target="_blank">
                                  <svg className="chIBQh" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="discord" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path d="M24.9419 11.5249C23.6279 10.9076 22.2407 10.4696 20.8158 10.2222C20.6208 10.5799 20.4443 10.9479 20.2872 11.3247C18.7694 11.09 17.2258 11.09 15.708 11.3247C15.5508 10.948 15.3744 10.5799 15.1795 10.2222C13.7536 10.4717 12.3655 10.9107 11.0502 11.5282C8.43887 15.4929 7.73099 19.3592 8.08493 23.1706C9.61417 24.3301 11.3258 25.2119 13.1455 25.7777C13.5552 25.2122 13.9178 24.6122 14.2293 23.9842C13.6376 23.7574 13.0665 23.4776 12.5225 23.148C12.6657 23.0415 12.8057 22.9317 12.941 22.8251C14.5236 23.5889 16.251 23.985 18 23.985C19.7489 23.985 21.4763 23.5889 23.0589 22.8251C23.1958 22.9398 23.3358 23.0495 23.4774 23.148C22.9324 23.4781 22.3602 23.7585 21.7675 23.9858C22.0786 24.6136 22.4412 25.213 22.8513 25.7777C24.6725 25.2142 26.3855 24.3328 27.915 23.1722C28.3303 18.7522 27.2055 14.9214 24.9419 11.5249ZM14.6776 20.8266C13.6913 20.8266 12.8765 19.9081 12.8765 18.778C12.8765 17.648 13.663 16.7214 14.6745 16.7214C15.686 16.7214 16.4945 17.648 16.4772 18.778C16.4599 19.9081 15.6828 20.8266 14.6776 20.8266ZM21.3223 20.8266C20.3344 20.8266 19.5227 19.9081 19.5227 18.778C19.5227 17.648 20.3092 16.7214 21.3223 16.7214C22.3353 16.7214 23.1376 17.648 23.1203 18.778C23.103 19.9081 22.3275 20.8266 21.3223 20.8266Z" fill="white" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa nHhqq">
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[141px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1j_-toggle" aria-expanded="false" aria-controls="_r_1j_-panel">
                                <span className="hvriwB">Info</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1j_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/about-us">
                                      <span className="ewmALX">About Us</span>
                                    </a>
                                    <a className="gZpOSt" href="https://www.gamdomcareers.com" rel="noopener" target="_blank">Careers</a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/support">
                                      <span className="ewmALX">Partnership</span>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/terms">
                                      <span className="ewmALX">TOS</span>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/refundpolicy">
                                      <span className="ewmALX">Policies</span>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/fair">
                                      <span className="ewmALX">Provably Fair</span>
                                    </a>
                                    <a className="gZpOSt" href="https://gamdommirrors.com/" rel="noreferrer noopener nofollow" target="_blank">Official Sites</a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/blog">
                                      <span className="ewmALX">Blog</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[156px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1k_-toggle" aria-expanded="false" aria-controls="_r_1k_-panel">
                                <span className="hvriwB">Originals</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1k_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/blackjack">
                                      <p className="ewmALX">Blackjack</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/keno">
                                      <p className="ewmALX">Keno</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/crash">
                                      <p className="ewmALX">Crash</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/plinko">
                                      <p className="ewmALX">Plinko</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/mines">
                                      <p className="ewmALX">Mines</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/dice">
                                      <p className="ewmALX">Dice</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/slide">
                                      <p className="ewmALX">Slide</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/hilo">
                                      <p className="ewmALX">HiLo</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/pocket-dice">
                                      <p className="ewmALX">Pocket Dice</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/twist">
                                      <p className="ewmALX">Twist</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/roulette">
                                      <p className="ewmALX">Roulette</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/slot-battles">
                                      <p className="ewmALX">Slot Battles</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino">
                                      <p className="ewmALX">Casino</p>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[143px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1l_-toggle" aria-expanded="false" aria-controls="_r_1l_-panel">
                                <span className="hvriwB">Casino</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1l_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino">
                                      <p className="ewmALX">Lobby</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/live-games">
                                      <p className="ewmALX">Live Games</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/slots">
                                      <p className="ewmALX">Slots</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/providers/gamdom-originals">
                                      <p className="ewmALX">Originals</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/category/gamdom-exclusives">
                                      <p className="ewmALX">Exclusive</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/providers">
                                      <p className="ewmALX">Providers</p>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[172.57px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1m_-toggle" aria-expanded="false" aria-controls="_r_1m_-panel">
                                <span className="hvriwB">Sports</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1m_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports/esports">
                                      <p className="ewmALX">E-Sport Betting</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports">
                                      <p className="ewmALX">Match Betting</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports/horse-racing-55">
                                      <p className="ewmALX">Horse Racing</p>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[172.57px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1n_-toggle" aria-expanded="false" aria-controls="_r_1n_-panel">
                                <span className="hvriwB">Promotional</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1n_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <button className="SoLRZ dENmAe cursor-pointer [transition:color_0.2s]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_1o_">
                                      <p className="ewmALX">Rewards</p>
                                    </button>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/affiliates-info">
                                      <p className="ewmALX">Affiliates</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/koth/weekly">
                                      <p className="ewmALX">King of the Hill</p>
                                    </a>
                                    <button className="SoLRZ dENmAe cursor-pointer [transition:color_0.2s]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_1q_">
                                      <p className="ewmALX">Redeem Code</p>
                                    </button>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/promotions">
                                      <p className="ewmALX">Promotions</p>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[197px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1s_-toggle" aria-expanded="false" aria-controls="_r_1s_-panel">
                                <span className="hvriwB">Support</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1s_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <a className={"idWZcz [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/" rel="noreferrer noopener nofollow" target="_blank">
                                      <p className="ewmALX">Help Center</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/support">
                                      <p className="ewmALX">Contact Us</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/faq">
                                      <p className="ewmALX">FAQ</p>
                                    </a>
                                    <a className={"hgWUuK [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/responsible-gambling">
                                      <p className="ewmALX">Responsible Gambling</p>
                                    </a>
                                    <button className="SoLRZ dENmAe cursor-pointer [transition:color_0.2s]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_1t_">
                                      <p className="ewmALX">Live Support</p>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa bhzShW [@media(min-width:1036px)]:max-w-[172.57px]">
                              <button className={"gyKZJk jXLqUF items-center text-start [-webkit-tap-highlight-color:transparent] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1v_-toggle" aria-expanded="false" aria-controls="_r_1v_-panel">
                                <span className="hvriwB">Payments</span>
                                <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 ccJUFW items-center" aria-hidden="true">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
                                    <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
                                  </svg>
                                </span>
                              </button>
                              <div className="kDdGTA" id="_r_1v_-panel" hidden>
                                <div className="iqMRBz">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                    <a className={"idWZcz [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/8981140-deposit-methods" rel="noreferrer noopener nofollow" target="_blank">
                                      <span className="ewmALX">Deposit Methods</span>
                                    </a>
                                    <a className={"idWZcz [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/8818767-how-to-deposit" rel="noreferrer noopener nofollow" target="_blank">
                                      <span className="ewmALX">How to Deposit</span>
                                    </a>
                                    <a className={"idWZcz [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/9734074-how-to-withdraw" rel="noreferrer noopener nofollow" target="_blank">
                                      <span className="ewmALX">How to Withdraw</span>
                                    </a>
                                    <a className={"idWZcz [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/13351931-supported-chains" rel="noreferrer noopener nofollow" target="_blank">
                                      <span className="ewmALX">Supported Chains</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="hpWttw items-center" />
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 ikRFkF iEDYun items-center">
                            <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://x.com/Gamdom" target="_blank">
                              <svg className="eSzOzt" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="twitter" role="img">
                                <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                <path d="M19.905 16.4695L27.3512 8H25.5869L19.1184 15.3524L13.9558 8H8L15.8086 19.1192L8 28H9.76429L16.591 20.2338L22.0442 28H28L19.905 16.4695ZM17.4877 19.2168L16.6954 18.1089L10.4005 9.30146H13.1108L18.1925 16.412L18.9815 17.5199L25.5861 26.7619H22.8758L17.4877 19.2168Z" fill="white" />
                              </svg>
                            </a>
                            <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://t.me/+4bwX_xN4WDcwNDg8" target="_blank">
                              <svg className="ihhsMN" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="telegram" role="img">
                                <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M19.044 23.2186L16.7861 25.3243C16.5097 25.5829 16.0598 25.3705 16.0853 24.9918C16.1559 23.9218 16.2656 22.2961 16.3391 21.3922C16.3509 21.2496 16.4705 21.0903 16.5842 20.987C19.2214 18.5873 21.8646 16.1935 24.5067 13.7977C24.6047 13.7092 24.7204 13.4909 24.6596 13.3758C24.591 13.246 24.2744 13.2853 24.1431 13.3679C20.7875 15.4883 17.4319 17.6078 14.0812 19.7351C13.8754 19.8649 13.6235 19.8964 13.3922 19.8216C12.0104 19.3761 10.6207 18.9542 9.23591 18.5155C8.9174 18.4142 8.53911 18.3139 8.50285 17.9176C8.46463 17.5035 8.81841 17.3068 9.1379 17.178C10.4257 16.6567 11.7222 16.1581 13.0168 15.6565C17.674 13.8557 22.331 12.056 26.9881 10.2562C27.144 10.1962 27.3517 10.1588 27.5144 10.1263C28.0025 10.028 28.4415 10.2739 28.4895 10.7695C28.5258 11.1325 28.4621 11.5367 28.3866 11.8956C27.4164 16.5269 26.4334 21.1562 25.4515 25.7865C25.1868 27.0375 24.5459 27.2745 23.5139 26.5103C22.184 25.5249 19.044 23.2186 19.044 23.2186Z" fill="white" />
                              </svg>
                            </a>
                            <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://www.youtube.com/@officialgamdom" target="_blank">
                              <svg className="bBizdX" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="youtube" role="img">
                                <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                <path d="M11.2695 26.75L24.7311 18.0005L11.2695 9.25V26.75Z" fill="white" />
                              </svg>
                            </a>
                            <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://discord.gg/gamdom" target="_blank">
                              <svg className="chIBQh" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="discord" role="img">
                                <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                <path d="M24.9419 11.5249C23.6279 10.9076 22.2407 10.4696 20.8158 10.2222C20.6208 10.5799 20.4443 10.9479 20.2872 11.3247C18.7694 11.09 17.2258 11.09 15.708 11.3247C15.5508 10.948 15.3744 10.5799 15.1795 10.2222C13.7536 10.4717 12.3655 10.9107 11.0502 11.5282C8.43887 15.4929 7.73099 19.3592 8.08493 23.1706C9.61417 24.3301 11.3258 25.2119 13.1455 25.7777C13.5552 25.2122 13.9178 24.6122 14.2293 23.9842C13.6376 23.7574 13.0665 23.4776 12.5225 23.148C12.6657 23.0415 12.8057 22.9317 12.941 22.8251C14.5236 23.5889 16.251 23.985 18 23.985C19.7489 23.985 21.4763 23.5889 23.0589 22.8251C23.1958 22.9398 23.3358 23.0495 23.4774 23.148C22.9324 23.4781 22.3602 23.7585 21.7675 23.9858C22.0786 24.6136 22.4412 25.213 22.8513 25.7777C24.6725 25.2142 26.3855 24.3328 27.915 23.1722C28.3303 18.7522 27.2055 14.9214 24.9419 11.5249ZM14.6776 20.8266C13.6913 20.8266 12.8765 19.9081 12.8765 18.778C12.8765 17.648 13.663 16.7214 14.6745 16.7214C15.686 16.7214 16.4945 17.648 16.4772 18.778C16.4599 19.9081 15.6828 20.8266 14.6776 20.8266ZM21.3223 20.8266C20.3344 20.8266 19.5227 19.9081 19.5227 18.778C19.5227 17.648 20.3092 16.7214 21.3223 16.7214C22.3353 16.7214 23.1376 17.648 23.1203 18.778C23.103 19.9081 22.3275 20.8266 21.3223 20.8266Z" fill="white" />
                              </svg>
                            </a>
                          </div>
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 gLrUHY jTCsda items-center">
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG gtGRBR [@media(max-width:1035px)]:items-center">
                              <a className={"cJrdCU btRShP items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://www.acmilan.com" rel="noopener noreferrer" target="_blank">
                                <img className="fmMvIi" alt="AC Milan" src="/site-assets/4113f832e2a9be18.webp" />
                                <p className="eOjlvH cIPnUl"><span className="fCuUDG">Official Partner of</span> <span>AC Milan</span></p>
                              </a>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 hMBPko items-center">
                              <img className="kZYNVL" alt="Casino of year" src="/site-assets/4595e74eed3e3a69-378b06924b0d972bccb33f9fa3a352d1.png" srcSet="/site-assets/4595e74eed3e3a69-378b06924b0d972bccb33f9fa3a352d1.png 68w" sizes="47px" />
                              <img className="kZYNVL" alt="Casino of year" src="/site-assets/36a746a8d7df340f-fed90fe697fbf7dd846ea5e1a68e9030.png" />
                              <a className={"cJrdCU items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://www.trustpilot.com/review/gamdom.com" rel="noopener noreferrer" target="_blank">
                                <img className="kZYNYk" alt="Trust logo" src="/site-assets/8cfe190958f625b9-8f43972c37c38370061b08487bdc20f8.png" />
                              </a>
                              <a className={"dVtJwm items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://gamecheck.com/online-casino/gamdom" rel="noopener noreferrer" target="_blank">
                                <picture>
                                  <source type="image/webp" srcSet="/site-assets/aabe8d8c4c7fe77a.webp 134w, /site-assets/73ced48dfe19eeec.webp 180w, /site-assets/ad450f6f8361347c.webp 268w, /site-assets/65bebc79b21e06de.webp 360w, /site-assets/4f48dc06cbeb5dfc.webp 402w, /site-assets/68b4497a9e56c393.webp 540w" sizes="(min-width: 1036px) 134px, 180px" />
                                  <img className="bzTDig" alt="GameCheck logo" src="/site-assets/e42ad07acd6434e0.png" />
                                </picture>
                              </a>
                              <a className={"cJrdCU items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://www.tanzanite.xyz/casinos/gamdomcom" rel="noopener noreferrer" target="_blank">
                                <img className="bzTAau" alt="Tanzanite logo" src="/site-assets/33e773f5d6594a33-b1aa1c858545c0f09f4581b9be2efc57.png" />
                              </a>
                            </div>
                          </div>
                          <div className="hpWttw items-center" />
                          <div className="iHsxPi [@media(min-width:1036px)]:items-center">
                            <div className="dDzZFS">
                              <p className="juTYK fjvSAi [@media(min-width:1036px)]:capitalize">Gamdom is owned and operated by Moon Revolution Limitada., registration number: 3-102-903008, registered address: n. 400, La Ceiba Street, San Rafael district, County of Escazu, San José, Costa Rica operates this website under licence number ALSI-152406043-FI4 issued by the Government of the Autonomous Island of Anjouan, Union of Comoros</p>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jSHa-dL dsqNVc">
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path d="M19.8127 11.9444C20.0607 10.1737 18.7807 9.21564 17.0405 8.58201L17.6006 6.1827L16.2165 5.81942L15.6612 8.15115C15.2932 8.04977 14.9252 7.96529 14.5491 7.87236L15.1012 5.51528L13.7171 5.14355L13.149 7.53442C12.845 7.45839 12.549 7.3908 12.261 7.31477V7.30632L10.3488 6.79942L9.98078 8.35391C9.98078 8.35391 11.0049 8.59891 10.9809 8.61581C11.5409 8.75943 11.6369 9.14805 11.6209 9.46064L10.9729 12.1894C11.0049 12.1979 11.0609 12.2148 11.1169 12.2317L10.9649 12.1894L10.0608 16.0165C9.98878 16.1939 9.81277 16.4643 9.42074 16.3629C9.42874 16.3798 8.41266 16.0926 8.41266 16.0926L7.72461 17.7569L9.52475 18.23C9.85277 18.3145 10.1808 18.4074 10.5088 18.4919L9.93278 20.9182L11.3089 21.2815L11.8689 18.8822C12.245 18.9836 12.613 19.0849 12.965 19.1779L12.397 21.5603L13.7731 21.9236L14.3411 19.4989C16.6933 19.9636 18.4694 19.7777 19.2135 17.522C19.8135 15.7056 19.1815 14.658 17.9414 13.9805C18.8455 13.7608 19.5255 13.1272 19.7015 11.8346L19.8127 11.9444ZM16.6525 16.6231C16.2205 18.431 13.3338 17.451 12.3962 17.206L13.1562 13.9872C14.0923 14.2322 17.0925 14.7222 16.6525 16.6147V16.6231ZM17.0765 11.9174C16.6845 13.5648 14.2763 12.7284 13.5002 12.5172L14.1883 9.60257C14.9644 9.80533 17.4766 10.1855 17.0765 11.909V11.9174Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M13.9385 4.83079L13.9404 4.82715V4.83435L19.3087 14.1561L13.9404 17.4769V17.4793L13.9385 17.4781L13.9363 17.4795L13.9299 17.4726L8.68957 14.1559L13.9323 4.84172L13.9363 4.8272L13.9385 4.83079ZM13.9404 22.9704V23.172L8.68945 15.2011L13.9404 18.5429V18.627L14.0051 18.5429L19.3101 15.2011L14.0051 23.172L13.9404 22.9704Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M9.0086 16.2461L7.72461 16.7111L8.33518 14.3774L9.62815 13.8869L11.4958 6.75879H16.1011L14.7363 11.9979L16.0023 11.5075L15.3918 13.8328L14.1078 14.3148L13.3446 17.2574H20.2763L19.4862 20.276H7.91586L9.0086 16.2461Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M15.2859 14.5393C15.1873 14.5468 14.6771 14.5765 13.5412 14.5765C12.6363 14.5765 11.9942 14.5542 11.7637 14.5393C8.26668 14.3982 5.65817 13.8475 5.65817 13.1929C5.65817 12.5382 8.26668 11.9805 11.7637 11.8394L11.7637 13.989C11.9919 14.0039 12.6445 14.041 13.5494 14.041C14.6356 14.041 15.1786 13.9965 15.2776 13.989L15.2776 11.8394C18.7665 11.9805 21.375 12.5312 21.375 13.1854C21.375 13.8397 18.7738 14.3983 15.2859 14.5393ZM15.2859 11.6236L15.2859 9.69676L20.1574 9.69676L20.1574 6.75879L6.8926 6.75879L6.8926 9.69676L11.7637 9.69676L11.7637 11.6236C7.80577 11.7886 4.82715 12.4936 4.82715 13.3492C4.82715 14.2048 7.80577 14.904 11.7637 15.0748L11.7637 21.2415L15.2859 21.2415L15.2859 15.0748C19.2356 14.9098 22.2065 14.2044 22.2065 13.3566C22.2065 12.5089 19.2356 11.787 15.2859 11.6241L15.2859 11.6236Z" fill="#F9F9F9" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.79297 6.75879L12.6513 23.1726L22.2068 12.0988L18.8237 9.03975L5.79297 6.75879ZM8.22436 8.06441L17.617 9.70882L13.9711 12.5983L8.22436 8.06441ZM7.57301 8.67512L13.5621 13.4003L12.6257 20.7686L7.57301 8.67512ZM18.6141 10.0447L20.6074 11.8472L15.1557 12.7863L18.6141 10.0447ZM14.4291 13.7912L20.4659 12.7516L13.5416 20.7763L14.4291 13.7912Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path d="M8.17432 7.43457H5.79299L10.7487 12.082C12.5434 13.7641 15.4532 13.7641 17.2491 12.082L22.2068 7.43457H19.8237L16.0584 10.9649C15.5099 11.477 14.7706 11.7641 14.0004 11.7641C13.2301 11.7641 12.4909 11.477 11.9423 10.9649L8.17432 7.43457Z" fill="white" />
                                <path d="M19.8328 20.5662H22.2067L17.2378 15.9128C15.4499 14.2388 12.5512 14.2388 10.762 15.9128L5.79297 20.5662H8.16528L11.9482 17.0245C12.4946 16.5149 13.2311 16.2292 13.9985 16.2292C14.7657 16.2292 15.5022 16.5149 16.0487 17.0245L19.8328 20.5662Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path d="M14.2051 6.36914C15.9569 6.39005 21.6785 6.81901 21.6787 14.0615C21.6787 22.0809 14.5815 21.5046 14.5498 21.502H9.47949V14.7607H7.69238V13.1104H9.47949V6.36914H14.2051ZM12.335 13.1104H15.4824V14.7607H12.335V18.7041H14.4541C15.0656 18.7048 18.8595 18.7091 18.8535 14.1162C18.8474 9.46819 15.085 9.16612 14.3359 9.16602H12.335V13.1104Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_11057_16453)">
                                  <path d="M28 0H0V28H28V0Z" fill="currentColor" />
                                  <path fillRule="evenodd" clipRule="evenodd" d="M7.65074 6.93534C7.75997 6.82384 7.90417 6.75879 8.05273 6.75879H21.9215C22.175 6.75879 22.3018 7.08404 22.1224 7.27453L19.3828 10.1878C19.278 10.2994 19.1338 10.3644 18.9809 10.3644H5.11205C4.85861 10.3644 4.7319 10.0391 4.91105 9.84864L7.65074 6.93534ZM7.65074 17.8125C7.7556 17.701 7.8998 17.636 8.05273 17.636H21.9215C22.175 17.636 22.3018 17.9612 22.1224 18.1518L19.3828 21.065C19.278 21.1766 19.1338 21.2416 18.9809 21.2416H5.11205C4.85861 21.2416 4.7319 20.9163 4.91105 20.7259L7.65074 17.8125ZM18.9809 12.1626C19.1338 12.1626 19.278 12.2276 19.3828 12.3391L22.1224 15.2524C22.3018 15.4429 22.175 15.7681 21.9215 15.7681H8.05273C7.8998 15.7681 7.7556 15.703 7.65074 15.5915L4.91105 12.6783C4.7319 12.4878 4.85861 12.1626 5.11205 12.1626H18.9809Z" fill="white" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_11057_16453">
                                    <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="white" />
                                  </clipPath>
                                </defs>
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_11057_16456)">
                                  <path d="M28 0H0V28H28V0Z" fill="currentColor" />
                                  <path d="M9.74702 13.912H7.74302V15.964H6.49502V13.912H4.49102V12.688H6.49502V10.636H7.74302V12.688H9.74702V13.912ZM16.0054 9.1V14.2H17.2174V15.424H16.0054V17.5H14.7094V15.424H10.4734V14.32L14.5294 9.1H16.0054ZM14.7094 14.2V10.684L12.0094 14.2H14.7094ZM17.9441 15.688C18.1761 15.912 18.4841 16.088 18.8681 16.216C19.2601 16.344 19.6641 16.408 20.0801 16.408C20.6721 16.408 21.1321 16.268 21.4601 15.988C21.7881 15.7 21.9521 15.308 21.9521 14.812C21.9521 14.332 21.7881 13.956 21.4601 13.684C21.1401 13.412 20.6841 13.276 20.0921 13.276C19.7241 13.276 19.3721 13.324 19.0361 13.42C18.7001 13.508 18.4161 13.632 18.1841 13.792V9.1H22.9841V10.372H19.4081V12.352C19.7681 12.232 20.1641 12.172 20.5961 12.172C21.1561 12.172 21.6481 12.284 22.0721 12.508C22.4961 12.724 22.8241 13.032 23.0561 13.432C23.2961 13.824 23.4161 14.272 23.4161 14.776C23.4161 15.336 23.2761 15.836 22.9961 16.276C22.7161 16.708 22.3241 17.048 21.8201 17.296C21.3161 17.536 20.7321 17.656 20.0681 17.656C19.2361 17.656 18.5281 17.476 17.9441 17.116V15.688Z" fill="white" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_11057_16456">
                                    <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="white" />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                            <div className="hpqnYv" />
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG cNNcHD" style={{ "--footer-floating-controls-clearance": "0px" } as CSSProperties}>
                              <div className="LanguageSelectV4styled__LanguageWrapper-sc-1k4i7k-0 fLeXDb">
                                <div className="react-aria-Select">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fqJHhR">
                                    <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa">
                                      <button className="fewEuq SelectV4styled__Button-sc-1uqng4w-3 iTUVsd items-center [box-shadow:rgba(255,255,255,0.03)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] cursor-pointer isolate tracking-[0px] no-underline [-webkit-tap-highlight-color:transparent]" id="footer-language-select-button" type="button" tabIndex={0} data-react-aria-pressable="true" aria-label="single-select" aria-labelledby="react-aria1877863606-_r_27_ footer-language-select-button" aria-haspopup="listbox" aria-expanded="false">
                                        <span className="iVfSRS" id="react-aria1877863606-_r_27_">
                                          <div className="gbuqCr items-center">
                                            <img className="LanguageSelectV4styled__StyledSelectedFlag-sc-1k4i7k-3 eCPOSG" alt="en-gb" src="/site-assets/942b903adcd605ea-35ec2865c6429814d4b00a0bae23f038.png" />
                                            <p className="hvriwB hYrIyV text-ellipsis">English</p>
                                          </div>
                                        </span>
                                        <svg className="SelectV4styled__StyledComboIcon-sc-1uqng4w-1 kRoJyD will-change-transform" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" aria-hidden="true">
                                          <path d="M9.66744 12.7755C9.47692 12.9322 9.23457 13.0118 8.98823 12.9986C8.74189 12.9854 8.50944 12.8803 8.33675 12.7042L2.3962 6.76361L2.32492 6.69233C2.139 6.50641 2.03456 6.25426 2.03456 5.99134C2.03456 5.72842 2.139 5.47627 2.32492 5.29036C2.51083 5.10445 2.76298 5 3.0259 5C3.28882 5 3.54097 5.10445 3.72689 5.29036L3.79817 5.36164L9.03774 10.6012L14.2773 5.37353C14.3686 5.28147 14.4771 5.2083 14.5966 5.15818C14.7162 5.10806 14.8445 5.08198 14.9741 5.08143C15.1037 5.08088 15.2322 5.10586 15.3522 5.15496C15.4722 5.20406 15.5813 5.27631 15.6733 5.36759C15.7654 5.45886 15.8386 5.56737 15.8887 5.68693C15.9388 5.80648 15.9649 5.93474 15.9654 6.06437C15.966 6.194 15.941 6.32248 15.8919 6.44245C15.8428 6.56243 15.7706 6.67156 15.6793 6.76362L9.73872 12.7042L9.66744 12.7755Z" fill="currentColor" />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                  <div style={{ border: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", height: "1px", margin: "-1px", overflow: "hidden", padding: "0px", position: "fixed", width: "1px", whiteSpace: "nowrap", top: "0px", left: "0px" } as CSSProperties} aria-hidden="true">
                                    <label id="bb-customSelect-KA0Ld-label">
                                      <div className="bb-custom-select-container bb-customSelect">
                                        <span className="bb-custom-select-opener" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-KA0Ld-panel" aria-activedescendant="bb-customSelect-KA0Ld-selectedOption" aria-labelledby="bb-customSelect-KA0Ld-label" tabIndex={0}>
                                          <span>English</span>
                                        </span>
                                        <select tabIndex={-1} title="" defaultValue="en-gb">
                                          <option value="" label=" "> </option>
                                          <option value="en-gb">English</option>
                                          <option value="bg-bg">Bulgarian</option>
                                          <option value="cs-cz">Czech</option>
                                          <option value="el-gr">Greek</option>
                                          <option value="es-es">Spanish</option>
                                          <option value="fr-fr">French</option>
                                          <option value="id-id">Indonesian</option>
                                          <option value="ja-jp">Japanese</option>
                                          <option value="ka-ge">Georgian</option>
                                          <option value="ko-kr">Korean</option>
                                          <option value="pl-pl">Polish</option>
                                          <option value="pt-pt">Portuguese</option>
                                          <option value="ru-ru">Russian</option>
                                          <option value="sr-rs">Serbian</option>
                                          <option value="th-th">Thai</option>
                                          <option value="tl-ph">Filipino</option>
                                          <option value="tr-tr">Turkish</option>
                                          <option value="vi-vn">Vietnamese</option>
                                          <option value="zh-cn">Chinese</option>
                                        </select>
                                        <div className="bb-custom-select-panel" id="bb-customSelect-KA0Ld-panel" role="listbox">
                                          <div className="bb-custom-select-option" role="option"> </div>
                                          <div className="bb-custom-select-option" role="option" id="bb-customSelect-KA0Ld-selectedOption">English</div>
                                          <div className="bb-custom-select-option" role="option">Bulgarian</div>
                                          <div className="bb-custom-select-option" role="option">Czech</div>
                                          <div className="bb-custom-select-option" role="option">Greek</div>
                                          <div className="bb-custom-select-option" role="option">Spanish</div>
                                          <div className="bb-custom-select-option" role="option">French</div>
                                          <div className="bb-custom-select-option" role="option">Indonesian</div>
                                          <div className="bb-custom-select-option" role="option">Japanese</div>
                                          <div className="bb-custom-select-option" role="option">Georgian</div>
                                          <div className="bb-custom-select-option" role="option">Korean</div>
                                          <div className="bb-custom-select-option" role="option">Polish</div>
                                          <div className="bb-custom-select-option" role="option">Portuguese</div>
                                          <div className="bb-custom-select-option" role="option">Russian</div>
                                          <div className="bb-custom-select-option" role="option">Serbian</div>
                                          <div className="bb-custom-select-option" role="option">Thai</div>
                                          <div className="bb-custom-select-option" role="option">Filipino</div>
                                          <div className="bb-custom-select-option" role="option">Turkish</div>
                                          <div className="bb-custom-select-option" role="option">Vietnamese</div>
                                          <div className="bb-custom-select-option" role="option">Chinese</div>
                                        </div>
                                      </div>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="jpkzYB">
                        <div className="jfZVlR [@media(min-width:1036px)]:self-center [@media(min-width:1036px)]:isolate [@media(min-width:1036px)]:max-w-[calc(1280px)]" role="contentinfo">
                          <div className="hpWttw dIsNll items-center" />
                          <div className="bYNAqb [@media(min-width:1036px)]:items-center">
                            <div className="gUyaRv items-center">
                              <div className="fEkJVR">
                                <a className="FooterV4styled__LinkEl-sc-1tb82rw-17 jkThbk" href="/">
                                  <svg className="btNmDx" viewBox="0 0 180.48 33.3" role="img" aria-label="Gamdom Logo" {...({ focusable: "false" } as any)}>
                                    <path d="M13.99,0v11.75c-.25,0-.51.06-.74.16l-12.05,5.6s0,0-.01,0c-.12.05-.24.08-.36.08-.39,0-.75-.27-.82-.65,0-.04-.01-.09-.01-.14V6.89h0c0-.3.18-.58.46-.71l4.28-2.01h0s0,0,0,0v5.18l4.68-2.17.1-.05V2l4.08-1.91c.12-.06.25-.09.38-.09h0Z" fill="#00FF77" />
                                    <path d="M13.99,0h0c.13,0,.26.03.38.09l4.08,1.91v5.14l.1.05,4.68,2.17v-5.18h0s0,0,0,0l4.28,2.01c.28.13.46.41.46.71,0,0,0,0,0,0v9.9s0,.09-.01.14c-.07.38-.43.65-.82.65-.12,0-.24-.02-.36-.08,0,0,0,0-.01,0l-12.05-5.6c-.23-.1-.49-.16-.74-.16V0Z" fill="#01D363" />
                                    <path d="M13.99,16.35h0v16.95h0s-.03,0-.05,0c-.22,0-.45-.05-.65-.14l-8.7-3.9c-.24-.11-.4-.33-.42-.59,0-.02,0-.05,0-.07v-7.56c0-.28.17-.53.42-.65l8.7-3.89c.08-.04.17-.06.25-.09.15-.04.3-.06.45-.06h0Z" fill="#00FF77" />
                                    <path d="M13.99,16.35h0c.15,0,.3.02.45.06.09.02.17.05.25.09l8.7,3.89c.26.12.42.37.42.65v7.56s0,.05,0,.07c-.02.25-.18.48-.42.59l-8.7,3.9c-.2.09-.43.13-.65.14-.02,0-.03,0-.05,0h0v-16.95h0Z" fill="#01D363" />
                                    <g fill="#FFFFFF">
                                      <path d="M59.17,16.03h-10.19v4.06h5.3c-.08.75-.45,1.29-1.1,1.65-.73.4-1.85.6-3.32.6-1.03,0-1.91-.11-2.62-.34-.66-.22-1.21-.54-1.61-.98-.4-.42-.7-.96-.89-1.62-.19-.66-.28-1.47-.28-2.41s.09-1.75.28-2.41c.19-.67.48-1.21.89-1.63.4-.43.94-.76,1.61-.98.71-.23,1.59-.35,2.62-.35,1.34,0,2.41.21,3.18.62.41.21.72.48.93.79.22.35.33.75.33,1.22v.41h4.88v-.41c0-1.19-.31-2.28-.92-3.24-.42-.65-.97-1.22-1.63-1.7-.6-.43-1.3-.78-2.09-1.06-.71-.24-1.49-.42-2.31-.54-.73-.11-1.53-.16-2.36-.16-3.38,0-5.97.81-7.7,2.42-1.7,1.59-2.57,3.95-2.57,7.02,0,2.63.64,4.75,1.9,6.3h-.11l.78.72c1.73,1.59,4.32,2.4,7.7,2.4,1.78,0,3.35-.23,4.68-.69,1.67-.58,2.92-1.51,3.72-2.76.61-.95.92-2.03.92-3.22v-3.71Z" />
                                      <path d="M66.21,7.78l-7.63,18.43h5.23l1.21-3.11h7.77l1.21,3.11h5.23l-7.63-18.43h-5.39ZM71.22,19.03h-4.63l2.32-6,2.31,6Z" />
                                      <path d="M92.47 16.26 85.92 7.78 80.85 7.78 80.85 26.21 85.72 26.21 85.72 14.49 92.47 23.24 99.22 14.5 99.22 26.21 104.1 26.21 104.1 7.78 99.03 7.78 92.47 16.26Z" />
                                      <path d="M116.89,7.78h-9.81v18.43h9.81c3.41,0,6-.77,7.7-2.3,1.72-1.54,2.59-3.86,2.59-6.92s-.87-5.38-2.59-6.92c-1.7-1.52-4.29-2.3-7.7-2.3ZM122.29,17c0,.94-.09,1.74-.28,2.36-.19.64-.49,1.16-.88,1.56-.41.41-.95.71-1.62.91-.7.21-1.58.32-2.62.32h-4.92v-10.31h4.92c1.05,0,1.93.1,2.62.31.67.2,1.22.51,1.62.92.39.39.69.91.88,1.55.18.64.28,1.44.28,2.37Z" />
                                      <path d="M147.05,9.98c-.89-.8-2.02-1.41-3.33-1.81-1.3-.4-2.81-.6-4.5-.6s-3.2.2-4.5.6c-1.31.4-2.42,1.01-3.32,1.81-.9.8-1.59,1.8-2.04,2.98-.45,1.17-.68,2.53-.68,4.04s.23,2.88.68,4.04c.46,1.17,1.14,2.18,2.04,2.98.89.79,2,1.4,3.31,1.81h0c1.31.39,2.82.59,4.5.59s3.2-.2,4.5-.59c1.31-.4,2.43-1.01,3.33-1.81.9-.81,1.58-1.81,2.03-2.98.45-1.17.68-2.53.68-4.04s-.23-2.87-.68-4.04c-.45-1.18-1.13-2.19-2.03-2.98ZM144.88,17c0,.92-.11,1.72-.33,2.39-.21.66-.53,1.21-.97,1.63-.43.44-1.01.77-1.71.99-.73.23-1.62.34-2.66.34s-1.93-.11-2.66-.34c-.7-.22-1.27-.55-1.72-.99-.43-.42-.76-.97-.97-1.63-.21-.68-.31-1.46-.31-2.4s.11-1.73.31-2.39c.21-.66.53-1.21.97-1.63.44-.44,1.02-.77,1.71-.99.73-.23,1.62-.34,2.66-.34s1.93.11,2.66.34c.7.22,1.28.55,1.72.99.43.42.76.97.97,1.63.22.66.32,1.46.32,2.39Z" />
                                      <path d="M169.35 7.78 162.79 16.26 156.23 7.78 151.16 7.78 151.16 26.21 156.04 26.21 156.04 14.49 162.79 23.24 169.54 14.49 169.54 26.21 174.42 26.21 174.42 7.78 169.35 7.78Z" />
                                    </g>
                                  </svg>
                                </a>
                              </div>
                            </div>
                            <div className="kDusNM">
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 ikRFkF iEDYun items-center">
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://x.com/Gamdom" target="_blank">
                                  <svg className="eSzOzt" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="twitter" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path d="M19.905 16.4695L27.3512 8H25.5869L19.1184 15.3524L13.9558 8H8L15.8086 19.1192L8 28H9.76429L16.591 20.2338L22.0442 28H28L19.905 16.4695ZM17.4877 19.2168L16.6954 18.1089L10.4005 9.30146H13.1108L18.1925 16.412L18.9815 17.5199L25.5861 26.7619H22.8758L17.4877 19.2168Z" fill="white" />
                                  </svg>
                                </a>
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://t.me/+4bwX_xN4WDcwNDg8" target="_blank">
                                  <svg className="ihhsMN" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="telegram" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M19.044 23.2186L16.7861 25.3243C16.5097 25.5829 16.0598 25.3705 16.0853 24.9918C16.1559 23.9218 16.2656 22.2961 16.3391 21.3922C16.3509 21.2496 16.4705 21.0903 16.5842 20.987C19.2214 18.5873 21.8646 16.1935 24.5067 13.7977C24.6047 13.7092 24.7204 13.4909 24.6596 13.3758C24.591 13.246 24.2744 13.2853 24.1431 13.3679C20.7875 15.4883 17.4319 17.6078 14.0812 19.7351C13.8754 19.8649 13.6235 19.8964 13.3922 19.8216C12.0104 19.3761 10.6207 18.9542 9.23591 18.5155C8.9174 18.4142 8.53911 18.3139 8.50285 17.9176C8.46463 17.5035 8.81841 17.3068 9.1379 17.178C10.4257 16.6567 11.7222 16.1581 13.0168 15.6565C17.674 13.8557 22.331 12.056 26.9881 10.2562C27.144 10.1962 27.3517 10.1588 27.5144 10.1263C28.0025 10.028 28.4415 10.2739 28.4895 10.7695C28.5258 11.1325 28.4621 11.5367 28.3866 11.8956C27.4164 16.5269 26.4334 21.1562 25.4515 25.7865C25.1868 27.0375 24.5459 27.2745 23.5139 26.5103C22.184 25.5249 19.044 23.2186 19.044 23.2186Z" fill="white" />
                                  </svg>
                                </a>
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://www.youtube.com/@officialgamdom" target="_blank">
                                  <svg className="bBizdX" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="youtube" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path d="M11.2695 26.75L24.7311 18.0005L11.2695 9.25V26.75Z" fill="white" />
                                  </svg>
                                </a>
                                <a className={"jTkBqt [@media(min-width:1036px)]:[&:focus-visible]:outline-2 [@media(min-width:1036px)]:[&:focus-visible]:outline-solid [@media(min-width:1036px)]:[&:focus-visible]:outline-[#00ff86] [@media(min-width:1036px)]:[&:focus-visible]:[outline-offset:-2px]"} href="https://discord.gg/gamdom" target="_blank">
                                  <svg className="chIBQh" width="1em" height="1em" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="discord" role="img">
                                    <path d="M0 18C0 10.5005 0 6.7508 1.90983 4.12215C2.52663 3.2732 3.2732 2.52663 4.12215 1.90983C6.7508 0 10.5005 0 18 0C25.4995 0 29.2492 0 31.8779 1.90983C32.7268 2.52663 33.4734 3.2732 34.0902 4.12215C36 6.7508 36 10.5005 36 18C36 25.4995 36 29.2492 34.0902 31.8779C33.4734 32.7268 32.7268 33.4734 31.8779 34.0902C29.2492 36 25.4995 36 18 36C10.5005 36 6.7508 36 4.12215 34.0902C3.2732 33.4734 2.52663 32.7268 1.90983 31.8779C0 29.2492 0 25.4995 0 18Z" fill="currentColor" />
                                    <path d="M24.9419 11.5249C23.6279 10.9076 22.2407 10.4696 20.8158 10.2222C20.6208 10.5799 20.4443 10.9479 20.2872 11.3247C18.7694 11.09 17.2258 11.09 15.708 11.3247C15.5508 10.948 15.3744 10.5799 15.1795 10.2222C13.7536 10.4717 12.3655 10.9107 11.0502 11.5282C8.43887 15.4929 7.73099 19.3592 8.08493 23.1706C9.61417 24.3301 11.3258 25.2119 13.1455 25.7777C13.5552 25.2122 13.9178 24.6122 14.2293 23.9842C13.6376 23.7574 13.0665 23.4776 12.5225 23.148C12.6657 23.0415 12.8057 22.9317 12.941 22.8251C14.5236 23.5889 16.251 23.985 18 23.985C19.7489 23.985 21.4763 23.5889 23.0589 22.8251C23.1958 22.9398 23.3358 23.0495 23.4774 23.148C22.9324 23.4781 22.3602 23.7585 21.7675 23.9858C22.0786 24.6136 22.4412 25.213 22.8513 25.7777C24.6725 25.2142 26.3855 24.3328 27.915 23.1722C28.3303 18.7522 27.2055 14.9214 24.9419 11.5249ZM14.6776 20.8266C13.6913 20.8266 12.8765 19.9081 12.8765 18.778C12.8765 17.648 13.663 16.7214 14.6745 16.7214C15.686 16.7214 16.4945 17.648 16.4772 18.778C16.4599 19.9081 15.6828 20.8266 14.6776 20.8266ZM21.3223 20.8266C20.3344 20.8266 19.5227 19.9081 19.5227 18.778C19.5227 17.648 20.3092 16.7214 21.3223 16.7214C22.3353 16.7214 23.1376 17.648 23.1203 18.778C23.103 19.9081 22.3275 20.8266 21.3223 20.8266Z" fill="white" />
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="hpWttw items-center" />
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG nHhqq">
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[141px]">
                              <p className="cdyKHM">Info</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/about-us">
                                  <span className="ewmALX">About Us</span>
                                </a>
                                <a className="jaSsFE" href="https://www.gamdomcareers.com" rel="noopener" target="_blank">Careers</a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/support">
                                  <span className="ewmALX">Partnership</span>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/terms">
                                  <span className="ewmALX">TOS</span>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/refundpolicy">
                                  <span className="ewmALX">Policies</span>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/fair">
                                  <span className="ewmALX">Provably Fair</span>
                                </a>
                                <a className="jaSsFE" href="https://gamdommirrors.com/" rel="noreferrer noopener nofollow" target="_blank">Official Sites</a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/blog">
                                  <span className="ewmALX">Blog</span>
                                </a>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[156px]">
                              <p className="cdyKHM">Originals</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/blackjack">
                                  <p className="ewmALX">Blackjack</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/keno">
                                  <p className="ewmALX">Keno</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/crash">
                                  <p className="ewmALX">Crash</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/plinko">
                                  <p className="ewmALX">Plinko</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/mines">
                                  <p className="ewmALX">Mines</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/dice">
                                  <p className="ewmALX">Dice</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/slide">
                                  <p className="ewmALX">Slide</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/hilo">
                                  <p className="ewmALX">HiLo</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/pocket-dice">
                                  <p className="ewmALX">Pocket Dice</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/twist">
                                  <p className="ewmALX">Twist</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/roulette">
                                  <p className="ewmALX">Roulette</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/slot-battles">
                                  <p className="ewmALX">Slot Battles</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino">
                                  <p className="ewmALX">Casino</p>
                                </a>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[143px]">
                              <p className="cdyKHM">Casino</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino">
                                  <p className="ewmALX">Lobby</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/live-games">
                                  <p className="ewmALX">Live Games</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/slots">
                                  <p className="ewmALX">Slots</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/providers/gamdom-originals">
                                  <p className="ewmALX">Originals</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/category/gamdom-exclusives">
                                  <p className="ewmALX">Exclusive</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/casino/providers">
                                  <p className="ewmALX">Providers</p>
                                </a>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[172.57px]">
                              <p className="cdyKHM">Sports</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports/esports">
                                  <p className="ewmALX">E-Sport Betting</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports">
                                  <p className="ewmALX">Match Betting</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/sports/horse-racing-55">
                                  <p className="ewmALX">Horse Racing</p>
                                </a>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[172.57px]">
                              <p className="cdyKHM">Promotional</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <button className="SoLRZ gOAoXr cursor-pointer [transition:color_0.2s]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_2a_">
                                  <p className="ewmALX">Rewards</p>
                                </button>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/affiliates-info">
                                  <p className="ewmALX">Affiliates</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/koth/weekly">
                                  <p className="ewmALX">King of the Hill</p>
                                </a>
                                <button className="SoLRZ gOAoXr cursor-pointer [transition:color_0.2s]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_2c_">
                                  <p className="ewmALX">Redeem Code</p>
                                </button>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/promotions">
                                  <p className="ewmALX">Promotions</p>
                                </a>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[197px]">
                              <p className="cdyKHM">Support</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <a className={"fdDkSi [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/" rel="noreferrer noopener nofollow" target="_blank">
                                  <p className="ewmALX">Help Center</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/support">
                                  <p className="ewmALX">Contact Us</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/faq">
                                  <p className="ewmALX">FAQ</p>
                                </a>
                                <a className={"gYVGBb [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="/help/responsible-gambling">
                                  <p className="ewmALX">Responsible Gambling</p>
                                </a>
                                <button className="SoLRZ gOAoXr cursor-pointer [transition:color_0.2s]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_2e_">
                                  <p className="ewmALX">Live Support</p>
                                </button>
                              </div>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 deSLwq [@media(min-width:1036px)]:max-w-[172.57px]">
                              <p className="cdyKHM">Payments</p>
                              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jbYgBj FooterV4Linksstyled__LinksBLock-sc-qnbg3l-6 iUoOta items-start">
                                <a className={"fdDkSi [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/8981140-deposit-methods" rel="noreferrer noopener nofollow" target="_blank">
                                  <span className="ewmALX">Deposit Methods</span>
                                </a>
                                <a className={"fdDkSi [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/8818767-how-to-deposit" rel="noreferrer noopener nofollow" target="_blank">
                                  <span className="ewmALX">How to Deposit</span>
                                </a>
                                <a className={"fdDkSi [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/9734074-how-to-withdraw" rel="noreferrer noopener nofollow" target="_blank">
                                  <span className="ewmALX">How to Withdraw</span>
                                </a>
                                <a className={"fdDkSi [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://help.gamdom.com/en/articles/13351931-supported-chains" rel="noreferrer noopener nofollow" target="_blank">
                                  <span className="ewmALX">Supported Chains</span>
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="hpWttw items-center" />
                          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 gLrUHY jTCsda items-center">
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG gtGRBR [@media(max-width:1035px)]:items-center">
                              <a className={"cJrdCU btRShP items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://www.acmilan.com" rel="noopener noreferrer" target="_blank">
                                <img className="fmMvIi" alt="AC Milan" src="/site-assets/4113f832e2a9be18.webp" />
                                <p className="eOjlvH cIPnUl"><span className="fCuUDG">Official Partner of</span> <span>AC Milan</span></p>
                              </a>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 hMBPko items-center">
                              <img className="kZYNVL" alt="Casino of year" src="/site-assets/4595e74eed3e3a69-378b06924b0d972bccb33f9fa3a352d1.png" srcSet="/site-assets/4595e74eed3e3a69-378b06924b0d972bccb33f9fa3a352d1.png 68w" sizes="47px" />
                              <img className="kZYNVL" alt="Casino of year" src="/site-assets/36a746a8d7df340f-fed90fe697fbf7dd846ea5e1a68e9030.png" />
                              <a className={"cJrdCU items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://www.trustpilot.com/review/gamdom.com" rel="noopener noreferrer" target="_blank">
                                <img className="kZYNYk" alt="Trust logo" src="/site-assets/8cfe190958f625b9-8f43972c37c38370061b08487bdc20f8.png" />
                              </a>
                              <a className={"dVtJwm items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://gamecheck.com/online-casino/gamdom" rel="noopener noreferrer" target="_blank">
                                <picture>
                                  <source type="image/webp" srcSet="/site-assets/aabe8d8c4c7fe77a.webp 134w, /site-assets/73ced48dfe19eeec.webp 180w, /site-assets/ad450f6f8361347c.webp 268w, /site-assets/65bebc79b21e06de.webp 360w, /site-assets/4f48dc06cbeb5dfc.webp 402w, /site-assets/68b4497a9e56c393.webp 540w" sizes="(min-width: 1036px) 134px, 180px" />
                                  <img className="bzTDig" alt="GameCheck logo" src="/site-assets/e42ad07acd6434e0.png" />
                                </picture>
                              </a>
                              <a className={"cJrdCU items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} href="https://www.tanzanite.xyz/casinos/gamdomcom" rel="noopener noreferrer" target="_blank">
                                <img className="bzTAau" alt="Tanzanite logo" src="/site-assets/33e773f5d6594a33-b1aa1c858545c0f09f4581b9be2efc57.png" />
                              </a>
                            </div>
                          </div>
                          <div className="hpWttw items-center" />
                          <div className="iHsxPi [@media(min-width:1036px)]:items-center">
                            <div className="dDzZFS">
                              <div className="fCmGeM" id="anj-f854db23-8a0f-4ed7-936a-237572303f56" />
                              <p className="juTYK fjvSAi [@media(min-width:1036px)]:capitalize">Gamdom is owned and operated by Moon Revolution Limitada., registration number: 3-102-903008, registered address: n. 400, La Ceiba Street, San Rafael district, County of Escazu, San José, Costa Rica operates this website under licence number ALSI-152406043-FI4 issued by the Government of the Autonomous Island of Anjouan, Union of Comoros</p>
                            </div>
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 jSHa-dL dsqNVc">
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path d="M19.8127 11.9444C20.0607 10.1737 18.7807 9.21564 17.0405 8.58201L17.6006 6.1827L16.2165 5.81942L15.6612 8.15115C15.2932 8.04977 14.9252 7.96529 14.5491 7.87236L15.1012 5.51528L13.7171 5.14355L13.149 7.53442C12.845 7.45839 12.549 7.3908 12.261 7.31477V7.30632L10.3488 6.79942L9.98078 8.35391C9.98078 8.35391 11.0049 8.59891 10.9809 8.61581C11.5409 8.75943 11.6369 9.14805 11.6209 9.46064L10.9729 12.1894C11.0049 12.1979 11.0609 12.2148 11.1169 12.2317L10.9649 12.1894L10.0608 16.0165C9.98878 16.1939 9.81277 16.4643 9.42074 16.3629C9.42874 16.3798 8.41266 16.0926 8.41266 16.0926L7.72461 17.7569L9.52475 18.23C9.85277 18.3145 10.1808 18.4074 10.5088 18.4919L9.93278 20.9182L11.3089 21.2815L11.8689 18.8822C12.245 18.9836 12.613 19.0849 12.965 19.1779L12.397 21.5603L13.7731 21.9236L14.3411 19.4989C16.6933 19.9636 18.4694 19.7777 19.2135 17.522C19.8135 15.7056 19.1815 14.658 17.9414 13.9805C18.8455 13.7608 19.5255 13.1272 19.7015 11.8346L19.8127 11.9444ZM16.6525 16.6231C16.2205 18.431 13.3338 17.451 12.3962 17.206L13.1562 13.9872C14.0923 14.2322 17.0925 14.7222 16.6525 16.6147V16.6231ZM17.0765 11.9174C16.6845 13.5648 14.2763 12.7284 13.5002 12.5172L14.1883 9.60257C14.9644 9.80533 17.4766 10.1855 17.0765 11.909V11.9174Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M13.9385 4.83079L13.9404 4.82715V4.83435L19.3087 14.1561L13.9404 17.4769V17.4793L13.9385 17.4781L13.9363 17.4795L13.9299 17.4726L8.68957 14.1559L13.9323 4.84172L13.9363 4.8272L13.9385 4.83079ZM13.9404 22.9704V23.172L8.68945 15.2011L13.9404 18.5429V18.627L14.0051 18.5429L19.3101 15.2011L14.0051 23.172L13.9404 22.9704Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M9.0086 16.2461L7.72461 16.7111L8.33518 14.3774L9.62815 13.8869L11.4958 6.75879H16.1011L14.7363 11.9979L16.0023 11.5075L15.3918 13.8328L14.1078 14.3148L13.3446 17.2574H20.2763L19.4862 20.276H7.91586L9.0086 16.2461Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M15.2859 14.5393C15.1873 14.5468 14.6771 14.5765 13.5412 14.5765C12.6363 14.5765 11.9942 14.5542 11.7637 14.5393C8.26668 14.3982 5.65817 13.8475 5.65817 13.1929C5.65817 12.5382 8.26668 11.9805 11.7637 11.8394L11.7637 13.989C11.9919 14.0039 12.6445 14.041 13.5494 14.041C14.6356 14.041 15.1786 13.9965 15.2776 13.989L15.2776 11.8394C18.7665 11.9805 21.375 12.5312 21.375 13.1854C21.375 13.8397 18.7738 14.3983 15.2859 14.5393ZM15.2859 11.6236L15.2859 9.69676L20.1574 9.69676L20.1574 6.75879L6.8926 6.75879L6.8926 9.69676L11.7637 9.69676L11.7637 11.6236C7.80577 11.7886 4.82715 12.4936 4.82715 13.3492C4.82715 14.2048 7.80577 14.904 11.7637 15.0748L11.7637 21.2415L15.2859 21.2415L15.2859 15.0748C19.2356 14.9098 22.2065 14.2044 22.2065 13.3566C22.2065 12.5089 19.2356 11.787 15.2859 11.6241L15.2859 11.6236Z" fill="#F9F9F9" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.79297 6.75879L12.6513 23.1726L22.2068 12.0988L18.8237 9.03975L5.79297 6.75879ZM8.22436 8.06441L17.617 9.70882L13.9711 12.5983L8.22436 8.06441ZM7.57301 8.67512L13.5621 13.4003L12.6257 20.7686L7.57301 8.67512ZM18.6141 10.0447L20.6074 11.8472L15.1557 12.7863L18.6141 10.0447ZM14.4291 13.7912L20.4659 12.7516L13.5416 20.7763L14.4291 13.7912Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path d="M8.17432 7.43457H5.79299L10.7487 12.082C12.5434 13.7641 15.4532 13.7641 17.2491 12.082L22.2068 7.43457H19.8237L16.0584 10.9649C15.5099 11.477 14.7706 11.7641 14.0004 11.7641C13.2301 11.7641 12.4909 11.477 11.9423 10.9649L8.17432 7.43457Z" fill="white" />
                                <path d="M19.8328 20.5662H22.2067L17.2378 15.9128C15.4499 14.2388 12.5512 14.2388 10.762 15.9128L5.79297 20.5662H8.16528L11.9482 17.0245C12.4946 16.5149 13.2311 16.2292 13.9985 16.2292C14.7657 16.2292 15.5022 16.5149 16.0487 17.0245L19.8328 20.5662Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="currentColor" />
                                <path d="M14.2051 6.36914C15.9569 6.39005 21.6785 6.81901 21.6787 14.0615C21.6787 22.0809 14.5815 21.5046 14.5498 21.502H9.47949V14.7607H7.69238V13.1104H9.47949V6.36914H14.2051ZM12.335 13.1104H15.4824V14.7607H12.335V18.7041H14.4541C15.0656 18.7048 18.8595 18.7091 18.8535 14.1162C18.8474 9.46819 15.085 9.16612 14.3359 9.16602H12.335V13.1104Z" fill="white" />
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_11057_16453)">
                                  <path d="M28 0H0V28H28V0Z" fill="currentColor" />
                                  <path fillRule="evenodd" clipRule="evenodd" d="M7.65074 6.93534C7.75997 6.82384 7.90417 6.75879 8.05273 6.75879H21.9215C22.175 6.75879 22.3018 7.08404 22.1224 7.27453L19.3828 10.1878C19.278 10.2994 19.1338 10.3644 18.9809 10.3644H5.11205C4.85861 10.3644 4.7319 10.0391 4.91105 9.84864L7.65074 6.93534ZM7.65074 17.8125C7.7556 17.701 7.8998 17.636 8.05273 17.636H21.9215C22.175 17.636 22.3018 17.9612 22.1224 18.1518L19.3828 21.065C19.278 21.1766 19.1338 21.2416 18.9809 21.2416H5.11205C4.85861 21.2416 4.7319 20.9163 4.91105 20.7259L7.65074 17.8125ZM18.9809 12.1626C19.1338 12.1626 19.278 12.2276 19.3828 12.3391L22.1224 15.2524C22.3018 15.4429 22.175 15.7681 21.9215 15.7681H8.05273C7.8998 15.7681 7.7556 15.703 7.65074 15.5915L4.91105 12.6783C4.7319 12.4878 4.85861 12.1626 5.11205 12.1626H18.9809Z" fill="white" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_11057_16453">
                                    <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="white" />
                                  </clipPath>
                                </defs>
                              </svg>
                              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_11057_16456)">
                                  <path d="M28 0H0V28H28V0Z" fill="currentColor" />
                                  <path d="M9.74702 13.912H7.74302V15.964H6.49502V13.912H4.49102V12.688H6.49502V10.636H7.74302V12.688H9.74702V13.912ZM16.0054 9.1V14.2H17.2174V15.424H16.0054V17.5H14.7094V15.424H10.4734V14.32L14.5294 9.1H16.0054ZM14.7094 14.2V10.684L12.0094 14.2H14.7094ZM17.9441 15.688C18.1761 15.912 18.4841 16.088 18.8681 16.216C19.2601 16.344 19.6641 16.408 20.0801 16.408C20.6721 16.408 21.1321 16.268 21.4601 15.988C21.7881 15.7 21.9521 15.308 21.9521 14.812C21.9521 14.332 21.7881 13.956 21.4601 13.684C21.1401 13.412 20.6841 13.276 20.0921 13.276C19.7241 13.276 19.3721 13.324 19.0361 13.42C18.7001 13.508 18.4161 13.632 18.1841 13.792V9.1H22.9841V10.372H19.4081V12.352C19.7681 12.232 20.1641 12.172 20.5961 12.172C21.1561 12.172 21.6481 12.284 22.0721 12.508C22.4961 12.724 22.8241 13.032 23.0561 13.432C23.2961 13.824 23.4161 14.272 23.4161 14.776C23.4161 15.336 23.2761 15.836 22.9961 16.276C22.7161 16.708 22.3241 17.048 21.8201 17.296C21.3161 17.536 20.7321 17.656 20.0681 17.656C19.2361 17.656 18.5281 17.476 17.9441 17.116V15.688Z" fill="white" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_11057_16456">
                                    <path d="M0 8C0 3.58172 3.58172 0 8 0H20C24.4183 0 28 3.58172 28 8V20C28 24.4183 24.4183 28 20 28H8C3.58172 28 0 24.4183 0 20V8Z" fill="white" />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                            <div className="hpqnYv" />
                            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG cNNcHD" style={{ "--footer-floating-controls-clearance": "39px" } as CSSProperties}>
                              <div className="LanguageSelectV4styled__LanguageWrapper-sc-1k4i7k-0 fLeXDb">
                                <div className="react-aria-Select">
                                  <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fqJHhR">
                                    <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 lalsqa">
                                      <button className="fewEuq SelectV4styled__Button-sc-1uqng4w-3 iTUVsd items-center [box-shadow:rgba(255,255,255,0.03)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] cursor-pointer isolate tracking-[0px] no-underline [-webkit-tap-highlight-color:transparent]" id="footer-language-select-button" type="button" tabIndex={0} data-react-aria-pressable="true" aria-label="single-select" aria-labelledby="react-aria1877863606-_r_2n_ footer-language-select-button" aria-haspopup="listbox" aria-expanded="false">
                                        <span className="iVfSRS" id="react-aria1877863606-_r_2n_">
                                          <div className="gbuqCr items-center">
                                            <img className="LanguageSelectV4styled__StyledSelectedFlag-sc-1k4i7k-3 eCPOSG" alt="en-gb" src="/site-assets/942b903adcd605ea-35ec2865c6429814d4b00a0bae23f038.png" />
                                            <p className="hvriwB hYrIyV text-ellipsis">English</p>
                                          </div>
                                        </span>
                                        <svg className="SelectV4styled__StyledComboIcon-sc-1uqng4w-1 kRoJyD will-change-transform" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" aria-hidden="true">
                                          <path d="M9.66744 12.7755C9.47692 12.9322 9.23457 13.0118 8.98823 12.9986C8.74189 12.9854 8.50944 12.8803 8.33675 12.7042L2.3962 6.76361L2.32492 6.69233C2.139 6.50641 2.03456 6.25426 2.03456 5.99134C2.03456 5.72842 2.139 5.47627 2.32492 5.29036C2.51083 5.10445 2.76298 5 3.0259 5C3.28882 5 3.54097 5.10445 3.72689 5.29036L3.79817 5.36164L9.03774 10.6012L14.2773 5.37353C14.3686 5.28147 14.4771 5.2083 14.5966 5.15818C14.7162 5.10806 14.8445 5.08198 14.9741 5.08143C15.1037 5.08088 15.2322 5.10586 15.3522 5.15496C15.4722 5.20406 15.5813 5.27631 15.6733 5.36759C15.7654 5.45886 15.8386 5.56737 15.8887 5.68693C15.9388 5.80648 15.9649 5.93474 15.9654 6.06437C15.966 6.194 15.941 6.32248 15.8919 6.44245C15.8428 6.56243 15.7706 6.67156 15.6793 6.76362L9.73872 12.7042L9.66744 12.7755Z" fill="currentColor" />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                  <div style={{ border: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", height: "1px", margin: "-1px", overflow: "hidden", padding: "0px", position: "fixed", width: "1px", whiteSpace: "nowrap", top: "0px", left: "0px" } as CSSProperties} aria-hidden="true">
                                    <label id="bb-customSelect-uP9j2-label">
                                      <div className="bb-custom-select-container bb-customSelect">
                                        <span className="bb-custom-select-opener" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-uP9j2-panel" aria-activedescendant="bb-customSelect-uP9j2-selectedOption" aria-labelledby="bb-customSelect-uP9j2-label" tabIndex={0}>
                                          <span>English</span>
                                        </span>
                                        <select tabIndex={-1} title="" defaultValue="en-gb">
                                          <option value="" label=" "> </option>
                                          <option value="en-gb">English</option>
                                          <option value="bg-bg">Bulgarian</option>
                                          <option value="cs-cz">Czech</option>
                                          <option value="el-gr">Greek</option>
                                          <option value="es-es">Spanish</option>
                                          <option value="fr-fr">French</option>
                                          <option value="id-id">Indonesian</option>
                                          <option value="ja-jp">Japanese</option>
                                          <option value="ka-ge">Georgian</option>
                                          <option value="ko-kr">Korean</option>
                                          <option value="pl-pl">Polish</option>
                                          <option value="pt-pt">Portuguese</option>
                                          <option value="ru-ru">Russian</option>
                                          <option value="sr-rs">Serbian</option>
                                          <option value="th-th">Thai</option>
                                          <option value="tl-ph">Filipino</option>
                                          <option value="tr-tr">Turkish</option>
                                          <option value="vi-vn">Vietnamese</option>
                                          <option value="zh-cn">Chinese</option>
                                        </select>
                                        <div className="bb-custom-select-panel" id="bb-customSelect-uP9j2-panel" role="listbox">
                                          <div className="bb-custom-select-option" role="option"> </div>
                                          <div className="bb-custom-select-option" role="option" id="bb-customSelect-uP9j2-selectedOption">English</div>
                                          <div className="bb-custom-select-option" role="option">Bulgarian</div>
                                          <div className="bb-custom-select-option" role="option">Czech</div>
                                          <div className="bb-custom-select-option" role="option">Greek</div>
                                          <div className="bb-custom-select-option" role="option">Spanish</div>
                                          <div className="bb-custom-select-option" role="option">French</div>
                                          <div className="bb-custom-select-option" role="option">Indonesian</div>
                                          <div className="bb-custom-select-option" role="option">Japanese</div>
                                          <div className="bb-custom-select-option" role="option">Georgian</div>
                                          <div className="bb-custom-select-option" role="option">Korean</div>
                                          <div className="bb-custom-select-option" role="option">Polish</div>
                                          <div className="bb-custom-select-option" role="option">Portuguese</div>
                                          <div className="bb-custom-select-option" role="option">Russian</div>
                                          <div className="bb-custom-select-option" role="option">Serbian</div>
                                          <div className="bb-custom-select-option" role="option">Thai</div>
                                          <div className="bb-custom-select-option" role="option">Filipino</div>
                                          <div className="bb-custom-select-option" role="option">Turkish</div>
                                          <div className="bb-custom-select-option" role="option">Vietnamese</div>
                                          <div className="bb-custom-select-option" role="option">Chinese</div>
                                        </div>
                                      </div>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="lPhwA">
                    <button className="eeeGjX dmBqaG items-center [box-shadow:rgba(0,0,0,0.25)_0px_2.75px_2.704px,rgba(255,255,255,0.03)_0px_0.917px_0px_inset,rgba(0,0,0,0.25)_0px_-0.917px_0px_inset] cursor-pointer no-underline will-change-auto [-webkit-tap-highlight-color:transparent]" type="button" tabIndex={0} data-react-aria-pressable="true" aria-label="Open chat" aria-expanded="false" id="react-aria1877863606-_r_1qv_">
                      <svg style={{ marginRight: "0.3786px" }} preserveAspectRatio="none" width="13.2125" height="12.8333" viewBox="0 0 13.2125 12.8333" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ overflow: "visible", focusable: "false" } as any)}>
                        <g id="Chat">
                          <path id="Vector" d="M10.8446 0.296296C11.9015 0.296296 12.7583 1.15311 12.7583 2.21004V8.58917C12.7583 9.64613 11.9015 10.5029 10.8446 10.5029H6.55581L3.51777 12.3258C3.3207 12.444 3.07526 12.4471 2.87527 12.3339C2.67528 12.2206 2.55165 12.0086 2.55165 11.7787V10.5029H1.91374C0.856814 10.5029 0 9.64613 0 8.58917V2.21004C0 1.15311 0.856814 0.296296 1.91374 0.296296H10.8446Z" fill="currentColor" />
                        </g>
                      </svg>
                    </button>
                    <button className="eeeGjX dmBqaG items-center [box-shadow:rgba(0,0,0,0.25)_0px_2.75px_2.704px,rgba(255,255,255,0.03)_0px_0.917px_0px_inset,rgba(0,0,0,0.25)_0px_-0.917px_0px_inset] cursor-pointer no-underline will-change-auto [-webkit-tap-highlight-color:transparent]" type="button" tabIndex={0} data-react-aria-pressable="true" aria-label="Live Support" id="react-aria1877863606-_r_1r1_">
                      <svg style={{ display: "block" }} preserveAspectRatio="none" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ overflow: "visible", focusable: "false" } as any)}>
                        <g id="rescue-ring, swim-boyle, help, support">
                          <path id="Vector" d="M5.04001 2.36924C3.31364 3.36559 2.2324 5.18742 2.17276 7.17152L2.03628 7.20788C1.02829 7.4776 0.539344 8.89717 0.939638 10.3907C1.33957 11.8832 2.47311 12.8682 3.48146 12.5987L4.07465 12.4391C4.3913 12.3542 4.54587 11.9159 4.42193 11.4549L3.52069 8.09121V7.34596C3.52069 5.77613 4.35745 4.32755 5.71648 3.54218C7.07677 2.75646 8.74923 2.75646 10.1092 3.54218C11.4682 4.32755 12.305 5.77613 12.305 7.34596V8.09425L11.4562 11.2601C11.1043 11.72 10.6613 12.1146 10.1426 12.4131C9.88241 12.5643 9.6091 12.6809 9.32934 12.7733C9.19788 12.5288 8.99352 12.3693 8.76015 12.3693H6.86399C6.46352 12.3693 6.14311 12.8321 6.14311 13.4066V13.5216C6.14311 14.0951 6.46352 14.5586 6.86399 14.5586H8.76033C9.03078 14.5586 9.26236 14.3451 9.38612 14.0317C9.85734 13.9049 10.3173 13.7204 10.7518 13.4702C11.2135 13.2035 11.6271 12.8759 11.9879 12.5029L12.3451 12.5989C13.3525 12.8684 14.487 11.8833 14.8862 10.3909C15.2863 8.89735 14.7977 7.47778 13.7892 7.20805L13.6531 7.1708C13.5922 5.18652 12.512 3.36559 10.7853 2.36942C9.89746 1.85647 8.90469 1.59999 7.91228 1.59999C6.92059 1.59981 5.92818 1.85629 5.04001 2.36924Z" fill="currentColor" />
                        </g>
                      </svg>
                    </button>
                  </div>
                  <div className="jkSMeA" />
                </div>
              </main>
            </div>
            <div className="bgOpAq" inert>
              <div className="boOPMZ min-h-0" />
              <div className="boOPMZ min-h-0" hidden />
            </div>
            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG hYuGRr gaMMCP [grid-area:chatbar]" />
          </div>
          <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 fnfoG hYuGRr iPYEnI [grid-area:chatbar]" />
          <div>
            <div className="Toastify" />
          </div>
          <div />
        </div>
      </div>
      <div className={"\x72esize-sensor"} style={{ pointerEvents: "none", position: "absolute", inset: "0px", overflow: "hidden", zIndex: "-1", visibility: "hidden", maxWidth: "100%" }} dir="ltr">
        <div className={"\x72esize-sensor-expand"} style={{ pointerEvents: "none", position: "absolute", inset: "0px", overflow: "hidden", zIndex: "-1", visibility: "hidden", maxWidth: "100%" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", transition: "all", width: "1546px", height: "874px" }} />
        </div>
        <div className={"\x72esize-sensor-shrink"} style={{ pointerEvents: "none", position: "absolute", inset: "0px", overflow: "hidden", zIndex: "-1", visibility: "hidden", maxWidth: "100%" }}>
          <div style={{ position: "absolute", left: "0px", top: "0px", transition: "all", width: "200%", height: "200%" }} />
        </div>
      </div>
      <img style={{ display: "none" }} src="/site-assets/d5abd722c16c701e.gif" height="1" width="1" fetchPriority="high" />
      <img style={{ display: "none" }} src="/site-assets/d5abd722c16c701e.gif" height="1" width="1" fetchPriority="high" />
      <img style={{ display: "none" }} src="/site-assets/d5abd722c16c701e.gif" height="1" width="1" fetchPriority="high" />
      <img style={{ display: "none" }} src="/site-assets/d5abd722c16c701e.gif" height="1" width="1" fetchPriority="high" />
      <img style={{ display: "none" }} src="/site-assets/d5abd722c16c701e.gif" height="1" width="1" fetchPriority="high" />
      <img style={{ display: "none" }} src="/site-assets/d5abd722c16c701e.gif" height="1" width="1" fetchPriority="high" />
      <div className="intercom-namespace" id="intercom-container">
        <div className="intercom-app" aria-live="polite">
          <div className="intercom-messenger-frame intercom-with-namespace-wawsyv invisible [transition:width_200ms,height_200ms,max-height_200ms,transform_300ms_cubic-bezier(0,1.2,1,1),opacity_83ms_ease-out]" />
          <div id="intercom-modal-container" />
        </div>
      </div>
      <div id="intercom-css-container" />
      <div className="dkoqtj" />
    </>
  );
}

function ImportedHeader() {
  return (
    <header className="hlvWwm [container:header/inline-size] [grid-area:header] [transition:background-color_200ms]">
      <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 iYlZrS bsEzFJ dYAeQn items-center">
        <div className="boOqQO items-center grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
          <a className={"cJqXBt items-center col-start-1 justify-self-start [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} aria-current="page" href="/">
            <svg className="fYPlHl" viewBox="0 0 180.48 33.3" role="img" aria-label="Gamdom Logo" {...({ focusable: "false" } as any)}>
              <path d="M13.99,0v11.75c-.25,0-.51.06-.74.16l-12.05,5.6s0,0-.01,0c-.12.05-.24.08-.36.08-.39,0-.75-.27-.82-.65,0-.04-.01-.09-.01-.14V6.89h0c0-.3.18-.58.46-.71l4.28-2.01h0s0,0,0,0v5.18l4.68-2.17.1-.05V2l4.08-1.91c.12-.06.25-.09.38-.09h0Z" fill="#00FF77" />
              <path d="M13.99,0h0c.13,0,.26.03.38.09l4.08,1.91v5.14l.1.05,4.68,2.17v-5.18h0s0,0,0,0l4.28,2.01c.28.13.46.41.46.71,0,0,0,0,0,0v9.9s0,.09-.01.14c-.07.38-.43.65-.82.65-.12,0-.24-.02-.36-.08,0,0,0,0-.01,0l-12.05-5.6c-.23-.1-.49-.16-.74-.16V0Z" fill="#01D363" />
              <path d="M13.99,16.35h0v16.95h0s-.03,0-.05,0c-.22,0-.45-.05-.65-.14l-8.7-3.9c-.24-.11-.4-.33-.42-.59,0-.02,0-.05,0-.07v-7.56c0-.28.17-.53.42-.65l8.7-3.89c.08-.04.17-.06.25-.09.15-.04.3-.06.45-.06h0Z" fill="#00FF77" />
              <path d="M13.99,16.35h0c.15,0,.3.02.45.06.09.02.17.05.25.09l8.7,3.89c.26.12.42.37.42.65v7.56s0,.05,0,.07c-.02.25-.18.48-.42.59l-8.7,3.9c-.2.09-.43.13-.65.14-.02,0-.03,0-.05,0h0v-16.95h0Z" fill="#01D363" />
              <g fill="#FFFFFF">
                <path d="M59.17,16.03h-10.19v4.06h5.3c-.08.75-.45,1.29-1.1,1.65-.73.4-1.85.6-3.32.6-1.03,0-1.91-.11-2.62-.34-.66-.22-1.21-.54-1.61-.98-.4-.42-.7-.96-.89-1.62-.19-.66-.28-1.47-.28-2.41s.09-1.75.28-2.41c.19-.67.48-1.21.89-1.63.4-.43.94-.76,1.61-.98.71-.23,1.59-.35,2.62-.35,1.34,0,2.41.21,3.18.62.41.21.72.48.93.79.22.35.33.75.33,1.22v.41h4.88v-.41c0-1.19-.31-2.28-.92-3.24-.42-.65-.97-1.22-1.63-1.7-.6-.43-1.3-.78-2.09-1.06-.71-.24-1.49-.42-2.31-.54-.73-.11-1.53-.16-2.36-.16-3.38,0-5.97.81-7.7,2.42-1.7,1.59-2.57,3.95-2.57,7.02,0,2.63.64,4.75,1.9,6.3h-.11l.78.72c1.73,1.59,4.32,2.4,7.7,2.4,1.78,0,3.35-.23,4.68-.69,1.67-.58,2.92-1.51,3.72-2.76.61-.95.92-2.03.92-3.22v-3.71Z" />
                <path d="M66.21,7.78l-7.63,18.43h5.23l1.21-3.11h7.77l1.21,3.11h5.23l-7.63-18.43h-5.39ZM71.22,19.03h-4.63l2.32-6,2.31,6Z" />
                <path d="M92.47 16.26 85.92 7.78 80.85 7.78 80.85 26.21 85.72 26.21 85.72 14.49 92.47 23.24 99.22 14.5 99.22 26.21 104.1 26.21 104.1 7.78 99.03 7.78 92.47 16.26Z" />
                <path d="M116.89,7.78h-9.81v18.43h9.81c3.41,0,6-.77,7.7-2.3,1.72-1.54,2.59-3.86,2.59-6.92s-.87-5.38-2.59-6.92c-1.7-1.52-4.29-2.3-7.7-2.3ZM122.29,17c0,.94-.09,1.74-.28,2.36-.19.64-.49,1.16-.88,1.56-.41.41-.95.71-1.62.91-.7.21-1.58.32-2.62.32h-4.92v-10.31h4.92c1.05,0,1.93.1,2.62.31.67.2,1.22.51,1.62.92.39.39.69.91.88,1.55.18.64.28,1.44.28,2.37Z" />
                <path d="M147.05,9.98c-.89-.8-2.02-1.41-3.33-1.81-1.3-.4-2.81-.6-4.5-.6s-3.2.2-4.5.6c-1.31.4-2.42,1.01-3.32,1.81-.9.8-1.59,1.8-2.04,2.98-.45,1.17-.68,2.53-.68,4.04s.23,2.88.68,4.04c.46,1.17,1.14,2.18,2.04,2.98.89.79,2,1.4,3.31,1.81h0c1.31.39,2.82.59,4.5.59s3.2-.2,4.5-.59c1.31-.4,2.43-1.01,3.33-1.81.9-.81,1.58-1.81,2.03-2.98.45-1.17.68-2.53.68-4.04s-.23-2.87-.68-4.04c-.45-1.18-1.13-2.19-2.03-2.98ZM144.88,17c0,.92-.11,1.72-.33,2.39-.21.66-.53,1.21-.97,1.63-.43.44-1.01.77-1.71.99-.73.23-1.62.34-2.66.34s-1.93-.11-2.66-.34c-.7-.22-1.27-.55-1.72-.99-.43-.42-.76-.97-.97-1.63-.21-.68-.31-1.46-.31-2.4s.11-1.73.31-2.39c.21-.66.53-1.21.97-1.63.44-.44,1.02-.77,1.71-.99.73-.23,1.62-.34,2.66-.34s1.93.11,2.66.34c.7.22,1.28.55,1.72.99.43.42.76.97.97,1.63.22.66.32,1.46.32,2.39Z" />
                <path d="M169.35 7.78 162.79 16.26 156.23 7.78 151.16 7.78 151.16 26.21 156.04 26.21 156.04 14.49 162.79 23.24 169.54 14.49 169.54 26.21 174.42 26.21 174.42 7.78 169.35 7.78Z" />
              </g>
            </svg>
          </a>
          <div className="dRljhy items-center col-start-3 justify-self-end">
            <div className="eqCfYR">
              <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bcaIjN">
                <button className="ikTviZ items-center cursor-pointer no-underline [-webkit-tap-highlight-color:transparent]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_54_">
                  <span className="kryoQx">
                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 hxPEwr">Sign in</span>
                  </span>
                </button>
                <button className="duizkL items-center [box-shadow:rgb(124,255,193)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] cursor-pointer isolate tracking-[0px] no-underline [-webkit-tap-highlight-color:transparent]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_56_">
                  <span className="kryoQx">
                    <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 hxPEwr">Sign up</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="kvxreE items-center grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
          <a className={"chFYbw items-center [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:outline-offset-2"} aria-current="page" href="/">
            <svg className="bZmCuG" viewBox="0 0 27.97 33.3" role="img" aria-label="Gamdom Logo" {...({ focusable: "false" } as any)}>
              <path d="M13.99,0v11.75c-.25,0-.51.06-.74.16l-12.05,5.6s0,0-.01,0c-.12.05-.24.08-.36.08-.39,0-.75-.27-.82-.65,0-.04-.01-.09-.01-.14V6.89h0c0-.3.18-.58.46-.71l4.28-2.01h0s0,0,0,0v5.18l4.68-2.17.1-.05V2l4.08-1.91c.12-.06.25-.09.38-.09h0Z" fill="#00FF77" />
              <path d="M13.99,0h0c.13,0,.26.03.38.09l4.08,1.91v5.14l.1.05,4.68,2.17v-5.18h0s0,0,0,0l4.28,2.01c.28.13.46.41.46.71,0,0,0,0,0,0v9.9s0,.09-.01.14c-.07.38-.43.65-.82.65-.12,0-.24-.02-.36-.08,0,0,0,0-.01,0l-12.05-5.6c-.23-.1-.49-.16-.74-.16V0Z" fill="#01D363" />
              <path d="M13.99,16.35h0v16.95h0s-.03,0-.05,0c-.22,0-.45-.05-.65-.14l-8.7-3.9c-.24-.11-.4-.33-.42-.59,0-.02,0-.05,0-.07v-7.56c0-.28.17-.53.42-.65l8.7-3.89c.08-.04.17-.06.25-.09.15-.04.3-.06.45-.06h0Z" fill="#00FF77" />
              <path d="M13.99,16.35h0c.15,0,.3.02.45.06.09.02.17.05.25.09l8.7,3.89c.26.12.42.37.42.65v7.56s0,.05,0,.07c-.02.25-.18.48-.42.59l-8.7,3.9c-.2.09-.43.13-.65.14-.02,0-.03,0-.05,0h0v-16.95h0Z" fill="#01D363" />
            </svg>
          </a>
          <div className="gMKFWH items-center col-start-3 justify-self-end">
            <div className="StackV4__StackV4Styled-sc-1xrrrtf-0 bcaIjN">
              <button className="ikTviZ items-center cursor-pointer no-underline [-webkit-tap-highlight-color:transparent]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_58_">
                <span className="kryoQx">
                  <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 hxPEwr">Sign in</span>
                </span>
              </button>
              <button className="duizkL items-center [box-shadow:rgb(124,255,193)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] cursor-pointer isolate tracking-[0px] no-underline [-webkit-tap-highlight-color:transparent]" type="button" tabIndex={0} data-react-aria-pressable="true" id="react-aria1877863606-_r_5a_">
                <span className="kryoQx">
                  <span className="ControlLabelV4__LabelText-sc-5c1h1s-0 hxPEwr">Sign up</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="gLYKbn" aria-hidden="true" />
    </header>
  );
}

function ImportedSectionWinterSlotselection() {
  return (
    <section className="ilWCNB lkfcUR isolate [container-type:inline-size]" aria-labelledby="_r_4_">
      <div className="wCmTc bOjOjx [@media(min-width:768px)]:[filter:blur(2px)]" aria-hidden="true" />
      <div className="wCmTc jwWnkQ [@media(min-width:768px)]:[filter:none]" aria-hidden="true" />
      <div className="wCmTc fAzXLu [@media(max-width:767px)]:[filter:none] [@media(min-width:768px)]:[filter:none]" aria-hidden="true" />
      <h2 className="bWwmNC damluh font-[family-name:Gamdom,sans-serif] uppercase [grid-area:title] [@media(max-width:767px)]:text-center" id="_r_4_">
        <span className="doYsAB">Winter slot</span>
        <span className="doYsAB">selection</span>
      </h2>
      <div className="iPCEdU [grid-area:cta]">
        <div className="hxAAoF">
          <a className="dzDxMU WinterSlotsSectionstyled__CtaButton-sc-1o96yp4-8 dFLRom items-center [box-shadow:rgb(124,255,193)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] isolate tracking-[0px]" href="/casino/category/winter-slots"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" aria-hidden="true"><g id="game.icon"><g id="Iconly/Bold/Game"><g id="Game"><path id="Vector" d="M8.35918 2C8.77134 2 9.09519 2.32755 9.09519 2.72254C9.09519 3.01156 9.34053 3.24277 9.63494 3.24277H10.6065C12.0883 3.25241 13.2954 4.43738 13.3052 5.88247V6.06551C14.2375 6.06551 15.1698 6.08478 16.1119 6.09441C19.5172 6.09441 22 8.52216 22 11.8748V16.1811C22 19.5337 19.5172 21.9615 16.1119 21.9615C14.7478 21.9904 13.3837 22 12.0098 22C10.6359 22 9.25221 21.9904 7.88813 21.9615C4.48283 21.9615 2 19.5337 2 16.1811V11.8748C2 8.52216 4.48283 6.09441 7.89794 6.09441C9.18351 6.07514 10.4985 6.05588 11.8332 6.05588V5.8921C11.8332 5.22736 11.2738 4.68786 10.6065 4.68786H9.63494C8.52601 4.68786 7.62316 3.80154 7.62316 2.72254C7.62316 2.32755 7.95682 2 8.35918 2ZM9.08538 11.5665C8.67321 11.5665 8.34936 11.894 8.34936 12.289V13.3006H7.30913C6.90677 13.3006 6.57311 13.6281 6.57311 14.0231C6.57311 14.4277 6.90677 14.7457 7.30913 14.7457H8.34936V15.7669C8.34936 16.1618 8.67321 16.4894 9.08538 16.4894C9.48773 16.4894 9.82139 16.1618 9.82139 15.7669V14.7457H10.8518C11.2542 14.7457 11.5878 14.4277 11.5878 14.0231C11.5878 13.6281 11.2542 13.3006 10.8518 13.3006H9.82139V12.289C9.82139 11.894 9.48773 11.5665 9.08538 11.5665ZM16.7988 14.9865H16.7007C16.2875 14.9865 15.9647 15.3141 15.9647 15.7091C15.9647 16.1137 16.2875 16.4316 16.7007 16.4316H16.7988C17.2012 16.4316 17.5348 16.1137 17.5348 15.7091C17.5348 15.3141 17.2012 14.9865 16.7988 14.9865ZM15.1207 11.6724H15.0226C14.6104 11.6724 14.2866 12 14.2866 12.395C14.2866 12.7996 14.6104 13.1175 15.0226 13.1175H15.1207C15.5231 13.1175 15.8567 12.7996 15.8567 12.395C15.8567 12 15.5231 11.6724 15.1207 11.6724Z" fill="currentColor" /></g></g></g></svg>Explore Games</a>
          <span className="kjHslg" aria-hidden="true" />
        </div>
      </div>
      <div className="klIkgV [grid-area:games] [overscroll-behavior-x:contain] [scroll-snap-type:x] [scrollbar-width:none] [@media(min-width:768px)]:self-center">
        <ul className="dVMdxc">
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_5_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="eager" alt="Game Night" src="/site-assets/d5f8e831825f8b63.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_5_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_6_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="eager" alt="Jingle Balls" src="/site-assets/10abadfa2bd08327.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_6_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/krampus-does-xmas-wicked-games">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="eager" alt="Krampus Does Xmas" src="/site-assets/ad0b0b28dee3ef84.avif" />
                  </span>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_8_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="eager" alt="Le Gift Grabber" src="/site-assets/43f207174ef03118.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_8_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_9_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="eager" alt="Dynamo's Show" src="/site-assets/f7a6f0d35f9cf554.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_9_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_a_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="eager" alt="Santa's Workhouse" src="/site-assets/da381a25b5afd272.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_a_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_b_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Gates of Olympus Xmas 1000" src="/site-assets/739985914c0cfc58.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_b_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_c_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Xmas Drop" src="/site-assets/e254a07d625a6cc0.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_c_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/bad-santa-peter-and-sons">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Bad Santa" src="/site-assets/b5c2343206e87051.avif" />
                  </span>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_e_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Big Catch Xmas" src="/site-assets/66518273dfbcef9e.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_e_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_f_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Le Santa" src="/site-assets/d07ee5fcc0d1428e.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_f_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} href="/casino/book-of-santa-2-endorphina">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Book of Santa 2" src="/site-assets/c0b7fb7a03660c39.avif" />
                  </span>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_h_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Sweet Bonanza Xmas 2500" src="/site-assets/d31cff6908d1a38d.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_h_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_i_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Santa's Rage" src="/site-assets/6b89bbe28ee0193f.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_i_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
          <li className="cLSwgW [scroll-snap-align:start]">
            <a className={"kPdACb [&:focus-visible]:outline-none"} aria-describedby="_r_j_" aria-disabled="true" href="/casino">
              <div className="GamesListV4styled__ItemSurface-sc-1bs9jhi-8 dhBlUB">
                <div className="GamesListV4styled__ItemBannerContainer-sc-1bs9jhi-4 jratFR isolate">
                  <span className="GameArtwork__GameArtworkFrame-sc-1no20rf-2 dWAXHu">
                    <img loading="lazy" alt="Monopoly Wild Christmas" src="/site-assets/6a67581929315620.avif" />
                  </span>
                </div>
                <div className="pBksT items-center [backdrop-filter:blur(2.5px)]">
                  <div className="jMDoSH items-center">
                    <img className="elCovE" width="41" height="41" alt="" aria-hidden="true" src="/site-assets/cf0a0f26ecf438c8-b75b5e57e5df660da823d0a236a3a3ec.png" />
                    <p className="fRScsj htMkvz text-center" id="_r_j_">Not available in<br />your region</p>
                  </div>
                </div>
              </div>
            </a>
          </li>
        </ul>
      </div>
      <div className="wCmTc irWGqD" aria-hidden="true">
        <div className="gfPwBD [filter:drop-shadow(rgba(0,0,0,0.73)_0px_5px_24px)]" />
      </div>
    </section>
  );
}

function ImportedSection35DaysOfGamdom() {
  return (
    <section className="fnlTak font-[family-name:Gamdom,sans-serif] [container:advent-calendar-banner/inline-size]" aria-labelledby="_r_5n_">
      <h2 className="kQSqnp" id="_r_5n_">35 days of Gamdom</h2>
      <p className="kQSqnp">Door 29 of 35 is open today.</p>
      <div className="DDftw">
        <div className="jBzSnX select-none" aria-hidden="true">
          <img className="fckKyq" sizes="auto, 955px" width="955" height="169" alt="" loading="lazy" decoding="async" srcSet="/site-assets/69d0012fb33f25cd.webp 480w, /site-assets/b8941d03b7945bc6.webp 720w, /site-assets/dd87c72d62d16538.webp 955w, /site-assets/112cea898cab8cc1.webp 1433w, /site-assets/1017d1a2e3dcde4c.webp 1910w" src="/site-assets/1017d1a2e3dcde4c.webp" />
          <div className="jVAQZp items-center">
            <div className="gFKQyn">
              <img className="gdqoBi [object-position:center_bottom]" sizes="352px" width="316.445" height="468.474" alt="" loading="lazy" decoding="async" srcSet="/site-assets/8d03cf8f0e59f784.webp 375w, /site-assets/bfbf57a526b88e86.webp 640w, /site-assets/5dacaea6ce3db48a.webp 769w" src="/site-assets/5dacaea6ce3db48a.webp" />
            </div>
          </div>
          <img className="dyXqjB" width="150.137" height="94.948" alt="" src="/site-assets/6c2cc677e2482aff-b9567bbaf4a6c88e2f245025d1ec1a91.png" />
          <img className="fgcAok" width="70.307" height="40.181" alt="" src="/site-assets/f7614a5e948aa2b3-ca9a97e72f3ffb3138767926600fa6f1.png" />
          <img className="hmsRXl" width="34.405" height="35.152" alt="" src="/site-assets/78b260550738346c-0b6cedb1ef0076fc339cb2368c1cf96d.png" />
          <img className="gDZQVM" width="250.547" height="97.268" alt="" src="/site-assets/5e0740766b2fc519-413637bd6492ec5a1f43b1526ab97c68.png" />
          <div className="excjoK items-center max-w-none">
            <div className="dvyAih">
              <img className="fTluNi" width="321.813" height="305.722" alt="" src="/site-assets/67f73144fcf839fb-0864fafddfbd5b6ba585f322293d22a0.png" srcSet="/site-assets/67f73144fcf839fb-0864fafddfbd5b6ba585f322293d22a0.png 347w" sizes="322px" />
              <img className="iAaQOC" width="34.859" height="305.41" alt="" src="/site-assets/6cc8d166acd2a4ad-24142773bc4169d6c3237687397551eb.png" srcSet="/site-assets/6cc8d166acd2a4ad-24142773bc4169d6c3237687397551eb.png 74w" sizes="35px" />
              <img className="isaNYb" width="309.63" height="34.567" alt="" src="/site-assets/fa11a25c80a054ca-46b215933f825e058040debef9bdb927.png" srcSet="/site-assets/fa11a25c80a054ca-46b215933f825e058040debef9bdb927.png 659w" sizes="310px" />
              <img className="cEyvOl" width="133.085" height="112.071" alt="" src="/site-assets/915409466548948e-241187d3cf27f6d16fc0022bfe88d1d3.png" srcSet="/site-assets/915409466548948e-241187d3cf27f6d16fc0022bfe88d1d3.png 146w" sizes="133px" />
              <span className="csUUND" />
              <span className="hNluJR">
                <span className="fZkQUJ items-center">
                  <span className="kBxliX [text-box:cap_alphabetic]">Dec</span>
                  <span className="fWQlOT">
                    <img className="Qtdfe" width="12.963" height="15.25" alt="" src="/site-assets/78d03121a2f7de59-3e46955c4e6611cb9f92f8a8ebcc7af4.png" srcSet="/site-assets/78d03121a2f7de59-3e46955c4e6611cb9f92f8a8ebcc7af4.png 14w" sizes="13px" />
                  </span>
                </span>
                <span className="dfiLfQ [text-box:cap_alphabetic]">25</span>
              </span>
            </div>
          </div>
        </div>
        <div className="hMRBPr">
          <img className="eawFUK" width="110.94" height="9.49" alt="" aria-hidden="true" src="/site-assets/096d7af1d44e0c53-8953a5b21d6ca1a635e34285511252f4.png" />
          <a className="haYuXE iDhKNn items-center [box-shadow:rgb(124,255,193)_0px_1px_0px_0px_inset,rgba(0,0,0,0.25)_0px_-1px_0px_0px_inset] isolate tracking-[0px]" href="/christmas-calendar">Open Advent Door</a>
        </div>
      </div>
      <div className="bHXjAP items-center">
        <span className="dGyvZn items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">20</span>
        </span>
        <span className="bwzHRT" aria-hidden="true" />
        <span className="dGyvZn items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">21</span>
        </span>
        <span className="bwzHRT" aria-hidden="true" />
        <span className="klOJxY items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">22</span>
        </span>
        <span className="cGLpqE" aria-hidden="true" />
        <span className="jftJEH items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">23</span>
        </span>
        <span className="bAqpxn" aria-hidden="true" />
        <span className="bicxte items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">24</span>
        </span>
        <span className="hJPgOq" aria-hidden="true" />
        <span className="dLFmyj items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">25</span>
        </span>
        <span className="hJPgOq" aria-hidden="true" />
        <span className="jDwpvZ items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">26</span>
        </span>
        <span className="hJPgOq" aria-hidden="true" />
        <span className="kmbgIw items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">27</span>
        </span>
        <span className="bAqpxn" aria-hidden="true" />
        <span className="jfGgPf items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">28</span>
        </span>
        <span className="cGLpqE" aria-hidden="true" />
        <span className="kGHgxI items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">29</span>
        </span>
        <span className="bwzHRT" aria-hidden="true" />
        <span className="kGHgxI items-center" aria-hidden="true">
          <span className="jnLmId [text-box:cap_alphabetic]">30</span>
        </span>
        <span className="bwzHRT" aria-hidden="true" />
        <div className="hlDNfE self-stretch">
          <span className="hCFiNu [text-box:cap_alphabetic]">Next Door in:</span>
          <span className="dMbewQ [text-box:cap_alphabetic]">11h 58min</span>
          <span className="fdIHNk" aria-hidden="true" />
          <img className="jXQYZ" width="113" height="222" alt="" aria-hidden="true" src="/site-assets/316548067f26f87c-4afaf37c636ffcd7ebed8a23de00203d.png" srcSet="/site-assets/316548067f26f87c-4afaf37c636ffcd7ebed8a23de00203d.png 222w" sizes="113px" />
        </div>
      </div>
    </section>
  );
}

function ImportedSectionGamdomCryptoCasinoSportsbook() {
  return (
    <section className="kRoJun [box-shadow:rgba(255,255,255,0.04)_0px_1px_0px_inset,rgba(0,0,0,0.39)_0px_3px_4.3px]">
      <h1 className="fGssvi">
        <button className={"efIZQM items-center cursor-pointer min-h-[48px] text-start [transition:background-color_0.15s] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#00ff86] [&:focus-visible]:[outline-offset:-2px]"} type="button" id="_r_1i_-toggle" aria-expanded="false" aria-controls="_r_1i_-panel">
          <span className="fRScsj">Gamdom: Crypto Casino &amp; Sportsbook</span>
          <span className="DisclosureV4styled__Indicator-sc-rpzuon-0 gZNyny items-center" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" viewBox="0 0 15 15" aria-hidden="true" {...({ focusable: "false" } as any)}>
              <path fill="currentColor" d="M6.78048 4.65532C6.91451 4.54507 7.08499 4.48907 7.25828 4.49835C7.43157 4.50764 7.5951 4.58153 7.71658 4.70547L11.8956 8.88449L11.9457 8.93463C12.0765 9.06542 12.15 9.2428 12.15 9.42776C12.15 9.61272 12.0765 9.7901 11.9457 9.92088C11.815 10.0517 11.6376 10.1251 11.4526 10.1251C11.2677 10.1251 11.0903 10.0517 10.9595 9.92088L10.9093 9.87073L7.22345 6.18484L3.53756 9.86238C3.47335 9.92713 3.39702 9.97861 3.31291 10.0139C3.22881 10.0491 3.13859 10.0675 3.04739 10.0679C2.9562 10.0682 2.86582 10.0507 2.78142 10.0161C2.69702 9.98159 2.62025 9.93076 2.55549 9.86655C2.49073 9.80234 2.43926 9.72601 2.404 9.64191C2.36874 9.5578 2.3504 9.46758 2.35001 9.37638C2.34962 9.28519 2.3672 9.19481 2.40174 9.11041C2.43628 9.02601 2.4871 8.94924 2.55131 8.88449L6.73033 4.70547L6.78048 4.65532Z" transform="rotate(90 7.5 7.5)" />
            </svg>
          </span>
        </button>
      </h1>
      <div className="bxWTXk" id="_r_1i_-panel" hidden>
        <div className="hQZOnh max-w-[760px]">
          <p className="paragraph medium13">Experience next-level crypto gaming with Gamdom, an online crypto casino and <a className="linkText" href="/sports">crypto sports betting</a> platform rolled into one. It's built for a fast, modern online crypto casino experience, where one account gets you access to 8,300+ <a className="linkText" href="/casino">online casino games</a>, along with betting odds on 30+ sports.</p>
          <p className="paragraph medium13">Launched in 2016, Gamdom now counts millions of players worldwide. Crypto runs through everything here, with Bitcoin and many other cryptocurrencies supported. The rewards keep pace: new players get a 15% rakeback boost, King of the Hill drops twice a month, with each event running its own leaderboard and prize pool. The perks never really stop.</p>
          <p className="paragraph medium13">The site is built for speed, start to finish. Simply sign up using an email or social account with no mandatory KYC verification needed.</p>
          <p className="paragraph medium13">Ready to explore the best of the best? As one of the most established online crypto casinos on the market, here's everything Gamdom brings to the table.</p>
          <h2 className="title bold18">Gamdom Online Crypto Casino at a Glance</h2>
          <div className="tableWrapper">
            <table className={"\x74able"}>
              <thead className="tableHead">
                <tr className="tableRow">
                  <th className="tableHeader text-start">Detail</th>
                  <th className="tableHeader text-start">Information</th>
                </tr>
              </thead>
              <tbody>
                <tr className="tableRow">
                  <td className="tableCell text-start">Launched</td>
                  <td className="tableCell text-start">2016</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Casino Games</td>
                  <td className="tableCell text-start">8,300+ (Slots, Live-Dealer Games, Gamdom Originals, and More)</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Game studios</td>
                  <td className="tableCell text-start">50+ (Pragmatic Play, Hacksaw Gaming, Nolimit City, and Others)</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Sports covered</td>
                  <td className="tableCell text-start">30+ (From Football and the Big Four American Sports to Niche Ones Like Lacrosse)</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Payment Methods</td>
                  <td className="tableCell text-start">50+ (Bitcoin, Ethereum, and Other Cryptos + Fiat Options)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 className="title bold18">Gamdom's Bitcoin Casino Games</h2>
          <p className="paragraph medium13">More than 8,300 online casino gambling games sit in the lobby, and that number keeps increasing with every new release. Gamdom's crypto casino games come from over 50 <a className="linkText" href="/casino/providers">software providers</a>, all licensed and verified for fairness by third-party auditors.</p>
          <p className="paragraph medium13">The range spans <a className="linkText" href="/casino/slots">online slots</a>, <a className="linkText" href="/casino/live-games">live casino games</a>, and in-house <a className="linkText" href="/casino/providers/gamdom-originals">Gamdom Originals</a>, which you can't play elsewhere.</p>
          <h2 className="title bold18">Gamdom Originals: In-House Provably Fair Crypto Casino Games</h2>
          <p className="paragraph medium13">Gamdom Originals are in-house games, which run on Gamdom's own engine, so you will not find them anywhere else. They're all based on <a className="linkText" href="/help/fair">provably fair</a> technology, which allows you to check a result yourself rather than blindly trusting the operator.</p>
          <p className="paragraph medium13">These games run at an RTP of up to 100%. Some are based on familiar table game and specialty concepts, while others are original inventions from Gamdom's development team. One thing ties them together: they're fun to play.</p>
          <p className="paragraph medium13">Our roster of Originals currently includes the following games:</p>
          <ul className="list">
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/crash">Crash</a>: Place a bet and watch the multiplier climb. Cash out before it crashes, or lose it all.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/dice">Dice</a>: Predict over or under your target number for a multiplier win.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/roulette">Roulette</a>: Red, black, or green. The wheel decides.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/blackjack">Blackjack</a>: Hit, stand, double, or split your way to 21 against the dealer.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/hilo">Hi-Lo</a>: Bet on whether the next card beats or falls short of the last one.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/plinko">Plinko</a>: Drop the ball and watch it bounce toward a multiplier.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/mines">Mines</a>: Reveal safe tiles on a grid full of hidden mines. Each one raises the multiplier.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/keno">Keno</a>: A number selection game with adjustable risk levels.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/twist">Twist</a>: Spin to fill three circles (Planet, Moon, and Sun). Cash out anytime, or push for more.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/slide">Limbo</a>: Set a target multiplier. Higher risk, higher reward.</li>
            <li className="listElement medium13 [list-style:disc]"><a className="linkText" href="/pocket-dice">Pocket Dice</a>: Pick a number, bet over or under, and roll. Manual, auto, and risk modes available.</li>
          </ul>
          <h3 className="subTitle bold16">Gamdom Exclusives &amp; Increased RTP Games</h3>
          <p className="paragraph medium13">Same as Originals, <a className="linkText" href="/casino/category/gamdom-exclusives">Gamdom Exclusives</a> are only available on this platform. However, they work differently: Originals are built by Gamdom, while Exclusives come from outside studios, secured through hand-picked deals. These include slots such as GamDoom and Gamdom Spinman, table games like Gamdom Auto Mega Roulette, and crash games like Gamdom Aviamasters.</p>
          <p className="paragraph medium13">In addition, you can also find some <a className="linkText" href="/casino/category/boosted-rtp-games">Increased RTP Games</a> in Gamdom's lobby. While you can find them at other online crypto casinos, the boosted RTP figures apply only to Gamdom.</p>
          <h3 className="subTitle bold16">Online Slot Games</h3>
          <p className="paragraph medium13">Slots make up the bulk of the library. Thousands of titles come from more than 50 studios, including <a className="linkText" href="/casino/providers/pragmatic-play">Pragmatic Play</a>, <a className="linkText" href="/casino/providers/hacksaw-gaming">Hacksaw Gaming</a>, and <a className="linkText" href="/casino/providers/nolimit-city">Nolimit City</a>.</p>
          <p className="paragraph medium13">Themes run from Norse mythology and ancient Egypt to sweets, fishing trips and heavy metal. The lobby sorts by provider, popularity or name. Open a game, and you'll see its RTP, volatility and bet range in the info panel before you spin.</p>
          <p className="paragraph medium13">They are all playable in demo mode too. That lets you learn a bonus round without staking anything.</p>
          <h3 className="subTitle bold16">Speciality Games</h3>
          <p className="paragraph medium13">Some games refuse to sit under either heading. Gamdom's quick-play corner holds grid games like Mines and number draws like Keno. Other instant-win formats include Crash, Plinko, and so on.</p>
          <h3 className="subTitle bold16">Live Casino Games</h3>
          <p className="paragraph medium13">The live casino runs to hundreds of tables. All are streamed in HD from real studios with human dealers. <a className="linkText" href="/casino/providers/pragmatic-play">Pragmatic Play Live</a> and <a className="linkText" href="/casino/providers/evolution-gaming">Evolution Gaming</a> supply the flagship tables.</p>
          <p className="paragraph medium13">Blackjack, roulette and baccarat come in dozens of variants. Sic bo, dragon tiger, and andar bahar sit alongside them, while game shows add a lighter option when a card table feels too quiet.</p>
          <h2 className="title bold18">Online Sportsbook</h2>
          <p className="paragraph medium13">The <a className="linkText" href="/sports">sportsbook</a> shares one account and one balance with the casino. The same balance backs a slot spin and a weekend accumulator. Crypto is what keeps it quick. Deposits confirm on-chain, not through a bank. You don't have to wait until Monday for funds to clear. Instead, you can withdraw winnings within minutes.</p>
          <p className="paragraph medium13">Coverage stretches across dozens of sports. Football (soccer) leads the way, with literally 100s of leagues and cup competitions covered. Other sports you can bet on at Gamdom include tennis, baseball, basketball, cricket, MMA, and even niche options like pesapallo or lacrosse.</p>
          <p className="paragraph medium13">Markets go well past the match result. You can bet on totals, handicaps, both teams to score, correct score, and more.</p>
          <p className="paragraph medium13">Stake singles, combos or system bets, with odds in decimal, fractional or American format. Bet Boost adds enhanced prices on selected football and major basketball events.</p>
          <h3 className="subTitle bold16">Live Betting</h3>
          <p className="paragraph medium13">Live betting means getting on after the first whistle. Prices move as the game does, refreshing in real time as goals go in. Quick Bet is the key feature here. Set a default stake and tap to place the bet, skipping the bet slip. Cashout, where offered, lets you settle early instead of sweating stoppage time. The cashout figure is always lower than the full potential win.</p>
          <h3 className="subTitle bold16">Esports</h3>
          <p className="paragraph medium13"><a className="linkText" href="/sports/esports">Esports</a> gets a full section on Gamdom's site rather than a buried submenu. CS2, Dota 2, League of Legends and Valorant carry the deepest markets. Coverage runs from tier-one events down to regional qualifiers. Simulated leagues sit alongside them. eSoccer, eBasketball and eCricket keep running when the real fixture list goes quiet. Live betting works the same way here as it does on football.</p>
          <h3 className="subTitle bold16">Horse Racing</h3>
          <p className="paragraph medium13">The <a className="linkText" href="/sports/horse-racing-55">racing section</a> covers horse racing and greyhounds. Cards from major racing nations open through the day. There is usually something off in the next few minutes. Racing and crypto pair up neatly. An afternoon card can turn over a dozen races, and payouts do not sit in a banking queue overnight.</p>
          <h2 className="title bold18">Promotions and VIP Rewards</h2>
          <p className="paragraph medium13">Gamdom has plenty of deals for every player. Here's what's on the table.</p>
          <h3 className="subTitle bold16">Welcome Bonus</h3>
          <ul className="list">
            <li className="listElement medium13 [list-style:disc]"><strong>Rakeback boost</strong>: 15% boosted instant rakeback for the first seven days of play.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Activation period</strong>: You have 6 hours to claim it on the <a className="linkText" href="/rewards">Rewards page</a>.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Redeem code</strong>: The right code will activate this bonus.</li>
          </ul>
          <h3 className="subTitle bold16">Gamdom Rewards</h3>
          <ul className="list">
            <li className="listElement medium13 [list-style:disc]"><strong>Rakeback</strong>: Earned from every bet across four pools (Instant, Daily, Weekly, and Monthly). You can claim Instant rakeback in full at any time, or convert it to a Reload for a 25% bonus paid out over seven days. Weekly and Monthly pools release at the end of their respective periods and must be claimed within the window, or they expire.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Royalty Up ranks</strong>: 24 levels across eight tiers: Bronze, Silver, Gold, Emerald, Sapphire, Ruby, Diamond, and Opal.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Manual claims</strong>: All rewards must be claimed from the <a className="linkText" href="/rewards">Rewards page</a>. None are credited automatically.</li>
          </ul>
          <h3 className="subTitle bold16">King of the Hill</h3>
          <ul className="list">
            <li className="listElement medium13 [list-style:disc]"><strong>Points race</strong>: Scored from bets, weighted by each game's RTP and house edge.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Daily leaderboard</strong>: $30,000 split between the top 200, resetting at 00:00 CET.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Bi-weekly leaderboards</strong>: $500,000 for the top 1,000 in each half of the month.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Prize terms</strong>: No wagering requirement, and prizes never expire.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Claim process</strong>: Claimed manually from the <a className="linkText" href="/rewards">Rewards page</a>, under Special Rewards.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Public rankings</strong>: Only the top three wagers are public, showing what it takes to hold a spot. We also have a 3-day <a className="linkText" href="/koth">KOTH leaderboard</a> for specific games.</li>
          </ul>
          <h3 className="subTitle bold16">Other Bonuses and Promos</h3>
          <ul className="list">
            <li className="listElement medium13 [list-style:disc]"><strong>Promo codes and reloads</strong>: Surface around new releases, events, and holidays.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Chat rains</strong>: Small amounts handed to players active in the community chat.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Sportsbook offers</strong>: Tend to follow the bigger competitions on the calendar.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Bitcoin VIP casino perks</strong>: Tailored offers and a dedicated manager, reserved for the platform's top tier.</li>
            <li className="listElement medium13 [list-style:disc]"><strong>Provider promotions</strong>: Bespoke missions, tournaments and prize drops run in partnership with featured studios.</li>
          </ul>
          <p className="paragraph medium13">Gamdom promos move fast, some lasting hours rather than weeks. Check the <a className="linkText" href="/promotions">promotions page</a> and Gamdom's socials regularly to catch them.</p>
          <h2 className="title bold18">Payment Methods</h2>
          <p className="paragraph medium13">Gamdom is an online Bitcoin casino that accepts many other cryptos, as well as fiat methods like bank cards and e-wallets. Below are some of the most popular banking options on Gamdom, along with details on minimum deposits and deposit/withdrawal speed.</p>
          <div className="tableWrapper">
            <table className={"\x74able"}>
              <thead className="tableHead">
                <tr className="tableRow">
                  <th className="tableHeader text-start">Method</th>
                  <th className="tableHeader text-start">Minimum deposit</th>
                  <th className="tableHeader text-start">Deposit speed</th>
                  <th className="tableHeader text-start">Withdrawal speed</th>
                </tr>
              </thead>
              <tbody>
                <tr className="tableRow">
                  <td className="tableCell text-start">Bitcoin (BTC)</td>
                  <td className="tableCell text-start">0.000001 BTC</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Ethereum (ETH)</td>
                  <td className="tableCell text-start">0.003 ETH</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Tether (USDT)</td>
                  <td className="tableCell text-start">5 USDT</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">USD Coin (USDC)</td>
                  <td className="tableCell text-start">5 USDC</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">USD1</td>
                  <td className="tableCell text-start">50 USD1</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Litecoin (LTC)</td>
                  <td className="tableCell text-start">0.015 LTC</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Tron (TRX)</td>
                  <td className="tableCell text-start">6.12 TRX</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Ripple (XRP)</td>
                  <td className="tableCell text-start">2.02 XRP, destination tag required</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Dogecoin (DOGE)</td>
                  <td className="tableCell text-start">6.96 DOGE</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Solana (SOL)</td>
                  <td className="tableCell text-start">0.0063 SOL</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Binance Coin (BNB)</td>
                  <td className="tableCell text-start">0.059 BNB</td>
                  <td className="tableCell text-start">On network confirmation</td>
                  <td className="tableCell text-start">5 minutes to 1 hour</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Bank and card</td>
                  <td className="tableCell text-start">Set by the provider</td>
                  <td className="tableCell text-start">Usually minutes</td>
                  <td className="tableCell text-start">Offered in some countries, slower than crypto</td>
                </tr>
                <tr className="tableRow">
                  <td className="tableCell text-start">Pulse Gift Cards</td>
                  <td className="tableCell text-start">$5</td>
                  <td className="tableCell text-start">Instant once redeemed</td>
                  <td className="tableCell text-start">Deposit method only</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="paragraph medium13">Minimums move with the market, so check the figure in the cashier before sending. Make sure to match the network shown on the deposit page, because coins sent over an unsupported chain are usually gone for good.</p>
          <p className="paragraph medium13">Withdraw in the same currency you deposited, since coin swapping is not supported. And remember that deposits must be wagered once before they can be withdrawn.</p>
          <h2 className="title bold18">Support, Security, and Responsible Gambling</h2>
          <p className="paragraph medium13">The platform operates under an Anjouan licence, number ALSI-152406043-FI4, held by operator Moon Revolution Limitada. Security runs on SSL encryption for player data and transactions. Two-factor authentication is available in account settings and is worth switching on, especially if you sign in with an email and password.</p>
          <p className="paragraph medium13">Identity verification isn't mandatory to play, deposit or withdraw, but Gamdom can still request it in specific cases: processing certain withdrawals, claiming particular promotions, or routine regulatory checks. Each player is allowed only one account, and holding more can lead to restrictions or forfeited funds.</p>
          <p className="paragraph medium13">RNG games are tested by iTech Labs, an independent auditing lab, while Gamdom Originals run on <a className="linkText" href="/help/fair">provably fair</a> technology, meaning that users can check outcomes on their own.</p>
          <p className="paragraph medium13">If you need to step back, Gamdom's <a className="linkText" href="/help/responsible-gambling">self-exclusion tool</a> blocks your account for a period you choose. For free, confidential support, contact <a className="linkText" href="https://www.begambleaware.org/" rel="noreferrer noopener nofollow" target="_blank">BeGambleAware</a> or <a className="linkText" href="https://www.gamcare.org.uk/" rel="noreferrer noopener nofollow" target="_blank">GamCare</a>. Anything else, from deposits to bet settlement, is covered in the <a className="linkText" href="/help/faq">help centre</a>. Support runs 24/7 through live chat and email at support@gamdom.com.</p>
          <h2 className="title bold18">Gamdom Blog</h2>
          <p className="paragraph medium13">The <a className="linkText" href="/blog">Gamdom blog</a> is the practical end of the site. It covers what new players actually get stuck on. That includes depositing with crypto for the first time, how King of the Hill points are earned, and what changed in the latest Originals update.</p>
          <p className="paragraph medium13">Beyond the how-to material, there are slot reviews, betting guides and tournament previews. Lighter reads sit in there too, like the most bizarre sports you can put money on.</p>
          <h2 className="title bold18">Gamdom Crypto Casino FAQs</h2>
          <h3 className="subTitle bold16">Is Gamdom a Real Online Casino?</h3>
          <p className="paragraph medium13">Yes. Gamdom is a real gambling site. It started as a CS:GO skin-betting platform but has grown into one of the leading crypto casino sites and sportsbooks.</p>
          <h3 className="subTitle bold16">Does Gamdom Crypto Casino Accept Bitcoin?</h3>
          <p className="paragraph medium13">As one of the leading Bitcoin casino sites, Gamdom accepts BTC, as well as ETH, USDT, and many other coins. Use the network shown on the deposit page. Withdraw in the same coin you deposited, as swapping is not supported.</p>
          <h3 className="subTitle bold16">Does Gamdom Have a Sportsbook?</h3>
          <p className="paragraph medium13">Yes. The Gamdom sportsbook covers dozens of sports plus esports and racing. Pre-match and live markets are available, along with singles, combos and system bets. It shares one wallet with the casino.</p>
          <h3 className="subTitle bold16">What are Gamdom Originals?</h3>
          <p className="paragraph medium13">Gamdom Originals are in-house games built by Gamdom. They include Crash, Dice, Plinko, Mines, Hilo and Roulette. Every round is provably fair, so you can verify the result yourself.</p>
          <h3 className="subTitle bold16">Is Gamdom a No-KYC Crypto Casino?</h3>
          <p className="paragraph medium13">Gamdom is one of the best crypto sites for user experience, mainly because it skips unnecessary KYC checks that would otherwise slow down registration. You can sign up and start playing at Gamdom without verifying your identity, though the platform reserves the right to request checks when it deems necessary.</p>
          <h3 className="subTitle bold16">Is Gamdom a Legit Crypto Casino?</h3>
          <p className="paragraph medium13">Gamdom is a legit casino, licensed in Anjouan (under number: ALSI-152406043-FI4) and operated by Moon Revolution Limitada. It has been running since 2016, and its games are independently audited.</p>
        </div>
      </div>
    </section>
  );
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
