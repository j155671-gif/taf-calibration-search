// TAF-CNLA-D01 (2025/10/31) 校正領域認證類別／項目與代碼。
// 另補上 TAF 名錄常用的「數位電表」名稱，方便使用者以口語查找。
const TAF_CATALOG_GROUPS = [
  ['KA', '長度', 'Length', [
    ['10','端點標準','End Standards', [['01','塊規','Gauge Block'],['02','塞規','Plug Gauge'],['03','環規','Ring Gauge'],['04','階規','Step Gauge'],['05','標準桿','Standard Bar'],['06','間隙規','Gap Gauge'],['07','螺紋環規','Screw Thread Ring Gauge'],['08','螺紋塞規','Screw Thread Plug Gauge'],['09','卡尺校正器','Caliper Checker'],['10','倍率標準片','Amplification Specimen'],['11','階高試片','Step Height Specimen'],['12','電子測距儀','Electronic Distance Meter'],['13','直立式量測儀','Vertical Measuring Instrument'],['14','水平式量測儀','Horizontal Measuring Instrument'],['15','直立式比較儀','Vertical Comparator'],['16','水平式比較儀','Horizontal Comparator'],['17','三線規','Wire Gauge'],['18','穩頻雷射','Stabilized Laser'],['19','量錶校正器','Dial Gauge Calibrator'],['20','雷射干涉儀','Laser Interferometer'],['21','衛星定位儀','Global Positioning System Receiver'],['22','標準粉體粒徑','Particle Size Standard'],['99','其他','Others']]],
    ['20','刻線標準','Line Scale Standards', [['01','標準直尺','Standard Rule'],['02','標準捲尺','Standard Tape'],['03','卡尺','Caliper'],['04','內徑測微計','Inside Micrometer'],['05','外徑測微器','Outside Micrometer'],['06','深度測微計','Depth Micrometer'],['07','三點式內徑測微計','Three Points Inside Micrometer'],['08','高度計','Height Gauge'],['09','光學尺','Optical Scale'],['10','針盤指示計','Dial Indicator'],['11','標準高度規','Height Master'],['12','深度校正儀','Depth Calibrator'],['13','水準尺','Levelling Staff'],['14','線距標準片','Pitch Standard'],['15','測厚計','Thickness Gauge'],['16','材料試驗機之伸長計','Extensometer of Testing Machine'],['17','材料試驗機速率','Testing Machine Speed'],['99','其他','Others']]],
    ['30','角度標準','Angle Standards', [['01','角度塊規','Angle Gauge Block'],['02','直角規','Square'],['03','方規','True Square'],['04','精密分度盤','Precision Index'],['05','多邊規','Polygon'],['06','V型塊','V Block'],['07','經緯儀','Theodolite'],['08','自動視準儀','Autocollimator'],['09','角度產生器','Angle Generator'],['10','旋轉盤','Rotary Table'],['11','齒輪','Gears'],['12','傾度儀','Inclinometer'],['13','傾斜儀','Tiltmeter'],['14','角尺','Square'],['15','水平儀','Spirit Level'],['16','電子水平儀','Electronic Level'],['17','錐度規','Taper Gauge'],['18','垂規','Optical Plummet'],['19','組合角尺','Combination Squares'],['20','水準儀','Survey Level'],['99','其他','Others']]],
    ['40','幾何／形狀標準','Geometric/Form Standards', [['01','表面粗糙度','Roughness'],['02','平台','Surface Plate'],['03','直規','Straight Edge'],['04','真圓度','Roundness'],['05','光學平板','Optical Flat'],['06','工具顯微鏡','Tool Maker’s Microscope'],['07','投影儀','Profile Projector'],['08','座標量測儀','Coordinate Measuring Machine'],['09','薄膜厚度標準','Film Thickness Standard'],['10','影像量測儀','Video Measurement System'],['11','微塵粒子計數器','Particle Counter'],['99','其他','Others']]]
  ]],
  ['KB', '振動量／聲量', 'Vibration & Acoustics', [
    ['10','振動標準','Vibration Standards', [['01','加速規','Accelerometer'],['02','振動計','Vibration Meter'],['03','振動校正器','Calibration Exciter'],['04','速度規','Velocity Sensor'],['05','衝擊加速規','Shock Accelerometer'],['99','其他','Others']]],
    ['20','聲量標準','Acoustics Standards', [['01','麥克風','Microphone'],['02','活塞式校正器','Pistonphone'],['03','音位校正器','Sound Level Calibrator'],['04','噪音計','Sound Level Meter'],['99','其他','Others']]]
  ]],
  ['KC', '質量／力量', 'Mass/Force', [
    ['10','質量標準／衡器','Mass Standards/Weighing Instruments', [['01','法碼','Weight'],['02','天平','Balance'],['03','槽秤','Hopper Scale'],['04','平台秤','Platform Scale'],['05','非標準法碼','Non-standard Weight'],['11','法碼密度','Density of Weight'],['99','其他','Others']]],
    ['20','力量標準','Force Standards', [['01','檢力環','Proving Ring'],['02','荷重元','Load Cell'],['03','環式動力計','Ring/Loop Dynamometer'],['04','測力計','Force Gauge'],['05','材料試驗機','Material Testing Machine'],['06','千斤頂','Jack'],['07','微奈米機械性質試片','Micro/Nano Mechanical Properties Specimen'],['99','其他','Others']]],
    ['30','容積標準','Volume Standards', [['01','標準量桶','Standard Tank'],['99','其他','Others']]],
    ['40','扭力標準','Torque Standards', [['01','扭力扳手','Torque Wrench'],['02','扭力起子','Torque Screwdriver'],['03','扭力計','Torque Sensor / Transducer / Gauge'],['04','扭力校正器','Torque Calibrator'],['05','扭力倍力器','Torque Multiplier'],['06','扭矩顯示器','Torque Display'],['99','其他','Others']]],
    ['50','硬度標準','Hardness Standards', [['01','硬度標準塊','Hardness Test Block'],['02','硬度試驗機','Hardness Tester'],['03','薄膜硬度標準','Hardness Standard of Thin Film'],['99','其他','Others']]]
  ]],
  ['KD', '壓力量／真空量', 'Pressure/Vacuum', [
    ['10','壓力標準','Pressure Standards', [['01','氣體活塞壓力計','Gas Lubricated Piston Pressure Gauge'],['02','液體活塞壓力計','Oil Lubricated Piston Pressure Gauge'],['03','汞柱壓力計','Mercury Manometer'],['04','壓力錶','Pressure Gauge'],['05','壓力轉換器','Pressure Transducer'],['06','空用數據測試儀','Air Data Test System'],['07','差壓計','Differential Pressure Gauge'],['99','其他','Others']]],
    ['20','真空標準','Vacuum Standards', [['01','旋轉轉子黏滯式真空計','Spinning Rotor Vacuum Gauge'],['02','離子真空計','Ionization Vacuum Gauge'],['03','電容式真空計','Capacitance Diaphragm Vacuum Gauge'],['04','壓縮式真空計','Compression Vacuum Gauge'],['05','熱偶真空計','Thermocouple Vacuum Gauge'],['06','真空計','Vacuum Gauge'],['07','氦氣測漏裝置','Helium Leak Detection Device'],['99','其他','Others']]]
  ]],
  ['KE', '溫度／濕度', 'Temperature/Humidity', [
    ['10','溫度標準','Temperature Standards', [['01','玻璃溫度計','Liquid-in-glass Thermometer'],['02','白金電阻溫度計','Platinum Resistance Thermometer'],['03','光學高溫度計','Optical Pyrometer'],['04','熱電偶','Thermocouple'],['05','熱電偶溫度計','Thermocouple Thermometer'],['06','溫度指示錶','Temperature Indicator'],['07','輻射溫度計','Radiation Thermometer'],['08','熱電偶模擬器','Thermocouple Simulator'],['09','溫度校正器','Temperature Calibrator']]],
    ['20','濕度標準','Humidity Standards', [['01','濕度計','Hygrometer'],['02','水份計','Moisture Meter'],['03','露點計','Dew Point Hygrometer'],['04','溫濕度記錄器','Temperature & Humidity Recorder'],['05','溫濕度控制櫃','Temperature & Humidity Controlled Chamber'],['99','其他','Others']]]
  ]],
  ['KF', '電量', 'Electricity', [
    ['10','交／直流電壓／電流標準','A.C./D.C. Voltage/Current Standards', [['01','直流電壓','D.C. Voltage'],['02','直流電流','D.C. Current'],['03','直流高壓','D.C. High Voltage'],['04','直流大電流','D.C. High Current'],['11','交流電壓','A.C. Voltage'],['12','交流電流','A.C. Current'],['13','交流高壓','A.C. High Voltage'],['14','交流大電流','A.C. High Current'],['15','約瑟夫森電壓','Josephson Voltage'],['16','比流器','Current Transformer'],['17','比壓器','Potential Transformer'],['18','感應式電流','Induction Type Current'],['19','電荷','Charge'],['20','變壓器匝比','Transformer Turn-Ratio'],['21','電流線圈','Current Coil'],['99','其他','Others']]],
    ['20','電力標準','Power Standards', [['01','交流電功率','A.C. Electrical Power'],['02','交流電能','A.C. Electrical Energy'],['03','相位角','Phase Angle'],['04','直流電功率','D.C. Electrical Power'],['05','直流電能','D.C. Electrical Energy'],['06','電功率原級','Electrical Power Primary'],['99','其他','Others']]],
    ['30','阻抗標準','Impedance Standards', [['01','電阻','Resistance'],['02','電感','Inductance']]],
    ['40','量測儀器','Measurement Equipment', [['01','示波器','Oscilloscope'],['02','網路分析儀','Network Analyzer'],['03','電容','Capacitance'],['04','射頻阻抗','Radio-frequency Impedance'],['06','片電阻','Sheet Resistance'],['07','接地阻抗','Grounding Bond'],['08','絕緣阻抗','Insulation Resistance'],['06','電源供應器','Power Supply'],['07','電子負載機','Electronic Load'],['08','頻譜分析儀','Spectrum Analyzer'],['12','信號產生器','Signal Generator'],['13','太陽電池','Solar Cell'],['14','阻抗分析儀、數位式LCR量測儀','LCR Measuring Instrument'],['15','ECG／EKG模擬器／校正器','ECG/EKG Simulator/Calibrator'],['16','電壓／電流測棒','Voltage/Current Probe'],['17','衝擊電壓試驗系統','Impulse Voltage Test System'],['99','數位電表','Digital Multimeter']]],
    ['50','安規／可靠度／電磁相容測試儀器','Safety/Reliability/EMC Testing Equipment', [['01','耐電壓試驗機','Withstand Voltage Tester'],['02','漏電流試驗盒、漏電流試計','Leakage Current Test Box / Meter'],['03','靜電放電脈波產生器、栓鎖測試系統','ESD Pulse Generator / Latch-up Test System'],['11','交流電壓電流諧波／閃爍','A.C. Voltage Current Harmonics & Flicker'],['12','車規測試器','Vehicle Simulation Tester'],['13','振鈴波測試器／產生器與CDN測試器','Ring Wave Tester / Generator and CDN Tester'],['15','脈衝波產生器','Impulse Generator'],['16','電源瞬斷模擬器／產生器','Voltage DIP Simulator/Generator'],['17','傳導擾動耐受測試器','Conducted Disturbances Tester'],['20','電快速瞬態脈衝群產生器','EFT/Burst Generator'],['21','突波模擬器／測試器','Surge Generator/Tester']]]
  ]],
  ['KG', '電磁量', 'Electromagnetics', [
    ['10','微波標準','Microwave Standards', [['01','微波標準','Microwave Standards'],['02','微波功率','Microwave Power'],['03','微波散射參數及阻抗','Microwave Scattering Parameters and Impedance'],['04','微波熱雜訊','Microwave Thermal Noise'],['05','微波衰減','Microwave Attenuation'],['06','微波場強度','Microwave Field Strength'],['07','微波天線','Microwave Antenna'],['99','其他','Others']]],
    ['20','磁量標準','Magnetics Standards', [['01','磁通','Magnetic Flux'],['02','磁通密度','Magnetic Flux Density'],['03','磁損','Core Loss'],['04','硬磁參數','Magnetic Properties of Hard Magnetic Material'],['05','磁矩','Magnetic Moment'],['06','軟磁參數','Magnetic Properties of Soft Magnetic Material'],['99','其他','Others']]],
    ['30','光量標準','Optical Radiation Standards', [['01','照度計','Illuminance Meter'],['02','亮度計','Photometer'],['03','光強度標準燈','Luminous Intensity Standard Lamp'],['04','分光輻射強度標準燈','Spectral Radiant Intensity Standard Lamp'],['05','穿透率','Spectral Transmittance'],['06','反射率','Spectral Reflectance'],['07','色度','Chromaticity Coordinate'],['08','光偵測器光譜響應','Spectral Responsivities of Photometric Detector'],['09','光纖功率','Optical Fiber Power'],['10','色差計','Chroma Meter'],['11','彩色分析儀','CRT Color Analyzer'],['12','光色計','Colorimeter'],['13','光波長','Wavelength'],['14','表面色','Surface Colour'],['15','光源色','Source Colour'],['16','光源色響應度','Source Colour Responsivity'],['17','反射比因子','Reflectance Factor'],['18','相關色溫','Correlated Color Temperature'],['19','光譜輻射亮度響應度','Spectral Radiance Responsivity'],['20','雷射功率響應度','Laser Power Responsivity'],['21','輻射照度響應度','Irradiance Responsivity'],['22','光譜輻射亮度','Spectral Radiance'],['23','光譜輻射照度標準燈','Spectral Irradiance Standard Lamp'],['24','亮度','Luminance'],['25','光通量','Luminous Flux'],['26','輻射功率','Radiant Power'],['27','光澤／光澤度','Gloss/Glossiness'],['28','光纖長度','Optical Fiber Length'],['29','光纖衰減量','Optical Fiber Attenuation'],['99','其他','Others']]]
  ]],
  ['KH', '流量', 'Flow', [
    ['10','流率標準','Flow Rate Standards', [['01','空氣流率','Air Flow Rate'],['02','水流率','Water Flow Rate'],['03','油流率','Oil Flow Rate'],['99','其他','Others']]],
    ['20','總量標準','Quantity Standards', [['01','空氣總量','Air Quantity'],['02','水總量','Water Quantity'],['03','油總量','Oil Quantity'],['99','其他','Others']]],
    ['30','流速','Velocity', [['01','風速計','Anemometer'],['02','流速儀','Current Meter'],['99','其他','Others']]],
    ['40','風向','Wind Direction', [['01','風向','Wind Direction']]]
  ]],
  ['KI', '化學量', 'Chemical', [
    ['10','黏度計','Viscometer', [['00','黏度計','Viscometer']]],['20','酸鹼度計','pH Meter', [['00','酸鹼度計','pH Meter']]],['30','比重計','Hydrometer', [['00','比重計','Hydrometer']]],['40','氣體標準','Gas Standards', [['00','氣體標準','Gas Standards']]],['50','溶液標準','Solution Standard', [['00','溶液標準','Solution Standard']]],['60','氣體感測器','Gas Detector', [['00','氣體感測器','Gas Detector']]],['70','氣體分析儀','Gas Analyzer', [['00','氣體分析儀','Gas Analyzer']]],['80','液體密度','Liquid Density', [['01','液體密度標準','Liquid Density Standard'],['02','液體密度計','Liquid Density Meter']]],['90','容積標準','Volume Standards', [['01','定量瓶','Volumetric Flask'],['02','定量吸管','Pipette'],['03','微量吸管','Micropipette'],['04','量筒','Measuring Cylinder'],['05','分注器','Dispenser'],['06','滴定器','Burette'],['99','其他','Others']]],['99','其他','Others', [['00','其他','Others']]]
  ]],
  ['KJ', '時頻', 'Time And Frequency', [['01','時間','Time', [['00','時間','Time']]],['02','頻率','Frequency', [['00','頻率','Frequency']]],['03','轉速計','Tachometer', [['00','轉速計','Tachometer']]],['99','其他','Others', [['00','其他','Others']]]]],
  ['KK', '游離輻射', 'Ionizing Radiation', [['10','輻射偵測儀器','Radiation Instrument', [['01','X射線輻射劑量偵測儀器','X-ray Radiation Dosemeter and Doseratemeter'],['02','加馬輻射劑量偵測儀器','Gamma Radiation Dosemeter and Doseratemeter'],['03','中子輻射劑量偵測儀器','Neutron Radiation Dosemeter and Doseratemeter'],['04','加馬放射性核種活度偵測儀器','Gamma Radiation Counter'],['05','貝他放射性核種活度偵測儀器','Beta Radiation Counter'],['06','阿伐放射性核種活度偵測儀器','Alpha Radiation Counter'],['07','貝他輻射劑量偵測儀器','Beta Radiation Dosemeter and Doseratemeter'],['08','X光機公稱電壓儀','kVp Meter for X-ray'],['99','其他','Others']]],['20','射源活度度量','Radioactivity Measurement', [['01','液體射源／以活度表示','Liquid Source / Activity'],['02','固體射源／以活度表示','Solid Source / Activity'],['03','固體射源／以阿伐發射率表示','Solid Source / Alpha Emission Rate'],['04','固體射源／以貝他發射率表示','Solid Source / Beta Emission Rate'],['05','中子射源／以發射率表示','Neutron Source / Emission Rate'],['06','加馬射源／以空氣克馬率表示','Gamma Source / Air Kerma Rate'],['07','貝他射源／以組織吸收劑量率表示','Beta Source / Tissue Absorbed Dose Rate'],['99','其他','Others']]]]]
];

const TAF_ALIAS_OVERRIDES = {
  '數位電表': ['電表','電錶','萬用電表','萬用電錶','數位萬用電表','multimeter','digital multimeter','DMM'],
  '噪音計': ['聲級計','音量計','sound level meter','noise meter','decibel meter'],
  '音位校正器': ['聲級校正器','噪音校正器','sound calibrator'],
  '照度計': ['光度計','lux meter','light meter'],
  '溫濕度記錄器': ['溫濕度計','溫度計','濕度計','thermo hygrometer'],
  '加速規': ['加速度計','accelerometer'],
  '塊規': ['量塊','gauge block'],
  '法碼': ['砝碼','標準砝碼','weight'],
  '壓力錶': ['壓力表','pressure gauge'],
  '卡尺': ['游標卡尺','caliper'],
  '示波器': ['oscilloscope'],
  '天平': ['電子天平','balance'],
  '風速計': ['anemometer']
};

window.TAF_CATALOG = TAF_CATALOG_GROUPS.flatMap(([categoryCode, category, categoryEn, groups]) => groups.flatMap(([groupCode, group, groupEn, items]) => items.map(([itemCode, name, en]) => ({
  code: `${categoryCode}-${groupCode}-${itemCode}`,
  categoryCode, category, categoryEn, groupCode, group, groupEn, name, en,
  aliases: TAF_ALIAS_OVERRIDES[name] || []
}))));

window.TAF_CATALOG_SOURCE = 'TAF-CNLA-D01（2025/10/31）';
