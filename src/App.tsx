/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(255,201,101)] p-4">
      <div className="box bg-[rgb(255,218,148)] w-[380px] shadow-[15px_15px_30px_rgba(0,0,0,0.25)] rounded-lg overflow-hidden hover:animate-shake transition-all duration-300">
        <div className="top h-[330px] relative bg-cover bg-center" style={{ backgroundImage: 'url(https://static.wixstatic.com/media/85c0bf_686e8bb61f2a456283758d302adddbf4~mv2.jpg/v1/fill/w_640,h_542,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/85c0bf_686e8bb61f2a456283758d302adddbf4~mv2.jpg)' }}>
          <h2 className="absolute bottom-4 left-4 text-white text-2xl font-bold drop-shadow-md">
            浮光書店<span className="smalltxt text-sm ml-2 font-normal opacity-90">IlluminationBooks</span>
          </h2>
        </div>
        <div className="bottom p-6">
          <ul className="space-y-4 text-gray-800">
            <li className="flex flex-col">
              <h3 className="font-bold text-sm text-gray-600 uppercase tracking-wider">地址:</h3>
              <span className="text-sm">號2樓, No.16 赤峰街47巷 大同區 台北市 103</span>
            </li>
            <li className="flex flex-col">
              <h3 className="font-bold text-sm text-gray-600 uppercase tracking-wider">電話:</h3>
              <span className="text-sm">02 2550 7288</span>
            </li>
            <li className="flex flex-col">
              <h3 className="font-bold text-sm text-gray-600 uppercase tracking-wider">開放時間:</h3>
              <span className="text-sm">今日正常營業 · 14:00–21:30</span>
            </li>
          </ul>

          <div className="buttons mt-8 flex gap-3">
            <a className="btn1 flex-1 text-center py-2 bg-[#A67C52] text-white font-bold rounded-md hover:bg-white hover:text-[#A67C52] transition-all shadow-sm border border-[#A67C52]" href="https://duringmyjourney.com/illuminationbooks/" target="_blank" rel="noopener noreferrer">前往網站</a>
            <a className="btn2 flex-1 text-center py-2 bg-[#A67C52] text-white font-bold rounded-md hover:bg-white hover:text-[#A67C52] transition-all shadow-sm border border-[#A67C52]" href="https://www.instagram.com/illuminationbooks/" target="_blank" rel="noopener noreferrer">更多資訊</a>
          </div>
        </div>
      </div>
    </div>
  );
}
