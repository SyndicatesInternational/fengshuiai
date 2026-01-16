import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Common
      app_name: "FengShui AI",
      back: "Back",
      next: "Next",
      confirm: "Confirm",
      cancel: "Cancel",
      save: "Save",
      edit: "Edit",
      delete: "Delete",
      loading: "Loading...",
      
      // Auth
      login: "Log In",
      signup: "Create Account",
      email: "Email Address",
      password: "Password",
      username: "Username",
      forgot_password: "Forgot Password?",
      stay_logged_in: "Stay Logged In",
      verify_email: "Verify Email",
      already_have_account: "Already have an account?",
      dont_have_account: "Don't have an account?",
      password_requirements: "Min 8 chars, 1 uppercase, 1 special char, 1 number",
      
      // Navigation
      nav_home: "Home",
      nav_membership: "Membership",
      nav_about: "About",
      nav_profile: "Profile",
      
      // Home
      welcome_back: "Welcome Back",
      start_analysis: "Start AI Analysis",
      previous_analyses: "Previous Analyses",
      no_analyses_yet: "No analyses yet",
      start_first_analysis: "Start your first feng shui analysis",
      
      // Analysis Wizard
      step: "Step",
      of: "of",
      environmental_context: "Environmental Context",
      location_access: "Location Access",
      confirm_nearby_features: "Confirm nearby features",
      internal_photography: "Internal Photography",
      take_photo: "Take Photo",
      align_compass: "Align Compass",
      main_entrance: "Main Entrance",
      bedroom: "Bedroom",
      bathroom: "Bathroom",
      kitchen: "Kitchen",
      living_room: "Living Room",
      add_another: "Add Another",
      external_views: "External Views",
      layout_grid: "Floor Layout",
      number_of_floors: "Number of Floors",
      drag_elements: "Drag elements to place",
      orient_layout: "Orient your layout",
      
      // Environmental Features
      greenery: "Greenery",
      buildings: "Buildings",
      mountains: "Mountains",
      cliffs: "Cliffs",
      powerlines: "Powerlines",
      sea: "Sea",
      lakes: "Lakes",
      rivers: "Rivers",
      
      // Rooms
      entrance: "Entrance",
      storage: "Storage",
      windows: "Windows",
      
      // Directions
      north: "N",
      south: "S",
      east: "E",
      west: "W",
      
      // Analysis Results
      analysis_complete: "Analysis Complete",
      feng_shui_report: "Feng Shui Report",
      ai_suggestion: "AI Suggestion",
      ask_ai: "Ask AI",
      coins_remaining: "Coins Remaining",
      
      // Membership
      current_plan: "Current Plan",
      monthly: "Monthly",
      quarterly: "Quarterly",
      upgrade_plan: "Upgrade Plan",
      coins: "Coins",
      transaction_history: "Transaction History",
      buy_coins: "Buy Coins",
      
      // Profile
      my_profile: "My Profile",
      edit_profile: "Edit Profile",
      delete_account: "Delete Account",
      logout: "Log Out",
      
      // About
      about_us: "About Us",
      feedback: "Feedback",
      terms_of_service: "Terms of Service",
      privacy_policy: "Privacy Policy",
    }
  },
  zh_CN: {
    translation: {
      // Common
      app_name: "风水AI",
      back: "返回",
      next: "下一步",
      confirm: "确认",
      cancel: "取消",
      save: "保存",
      edit: "编辑",
      delete: "删除",
      loading: "加载中...",
      
      // Auth
      login: "登录",
      signup: "创建账户",
      email: "电子邮箱",
      password: "密码",
      username: "用户名",
      forgot_password: "忘记密码？",
      stay_logged_in: "保持登录",
      verify_email: "验证邮箱",
      already_have_account: "已有账户？",
      dont_have_account: "没有账户？",
      password_requirements: "至少8位，含大写字母、特殊字符和数字",
      
      // Navigation
      nav_home: "首页",
      nav_membership: "会员",
      nav_about: "关于",
      nav_profile: "我的",
      
      // Home
      welcome_back: "欢迎回来",
      start_analysis: "开始AI分析",
      previous_analyses: "历史分析",
      no_analyses_yet: "暂无分析记录",
      start_first_analysis: "开始您的第一次风水分析",
      
      // Analysis Wizard
      step: "步骤",
      of: "/",
      environmental_context: "环境信息",
      location_access: "位置授权",
      confirm_nearby_features: "确认周边环境",
      internal_photography: "室内拍摄",
      take_photo: "拍照",
      align_compass: "对准罗盘",
      main_entrance: "大门",
      bedroom: "卧室",
      bathroom: "卫生间",
      kitchen: "厨房",
      living_room: "客厅",
      add_another: "添加更多",
      external_views: "窗外景观",
      layout_grid: "户型布局",
      number_of_floors: "楼层数",
      drag_elements: "拖拽放置元素",
      orient_layout: "调整朝向",
      
      // Environmental Features
      greenery: "绿植",
      buildings: "建筑",
      mountains: "山脉",
      cliffs: "悬崖",
      powerlines: "电线",
      sea: "大海",
      lakes: "湖泊",
      rivers: "河流",
      
      // Rooms
      entrance: "入口",
      storage: "储物间",
      windows: "窗户",
      
      // Directions
      north: "北",
      south: "南",
      east: "东",
      west: "西",
      
      // Analysis Results
      analysis_complete: "分析完成",
      feng_shui_report: "风水报告",
      ai_suggestion: "AI建议",
      ask_ai: "咨询AI",
      coins_remaining: "剩余金币",
      
      // Membership
      current_plan: "当前套餐",
      monthly: "月度会员",
      quarterly: "季度会员",
      upgrade_plan: "升级套餐",
      coins: "金币",
      transaction_history: "交易记录",
      buy_coins: "购买金币",
      
      // Profile
      my_profile: "我的资料",
      edit_profile: "编辑资料",
      delete_account: "删除账户",
      logout: "退出登录",
      
      // About
      about_us: "关于我们",
      feedback: "反馈意见",
      terms_of_service: "服务条款",
      privacy_policy: "隐私政策",
    }
  },
  zh_TW: {
    translation: {
      // Common
      app_name: "風水AI",
      back: "返回",
      next: "下一步",
      confirm: "確認",
      cancel: "取消",
      save: "儲存",
      edit: "編輯",
      delete: "刪除",
      loading: "載入中...",
      
      // Auth
      login: "登入",
      signup: "建立帳戶",
      email: "電子郵件",
      password: "密碼",
      username: "用戶名",
      forgot_password: "忘記密碼？",
      stay_logged_in: "保持登入",
      verify_email: "驗證郵件",
      already_have_account: "已有帳戶？",
      dont_have_account: "沒有帳戶？",
      password_requirements: "至少8位，含大寫字母、特殊字符和數字",
      
      // Navigation
      nav_home: "首頁",
      nav_membership: "會員",
      nav_about: "關於",
      nav_profile: "我的",
      
      // Home
      welcome_back: "歡迎回來",
      start_analysis: "開始AI分析",
      previous_analyses: "歷史分析",
      no_analyses_yet: "暫無分析記錄",
      start_first_analysis: "開始您的第一次風水分析",
      
      // Analysis Wizard
      step: "步驟",
      of: "/",
      environmental_context: "環境資訊",
      location_access: "位置授權",
      confirm_nearby_features: "確認周邊環境",
      internal_photography: "室內拍攝",
      take_photo: "拍照",
      align_compass: "對準羅盤",
      main_entrance: "大門",
      bedroom: "臥室",
      bathroom: "衛生間",
      kitchen: "廚房",
      living_room: "客廳",
      add_another: "新增更多",
      external_views: "窗外景觀",
      layout_grid: "戶型佈局",
      number_of_floors: "樓層數",
      drag_elements: "拖曳放置元素",
      orient_layout: "調整朝向",
      
      // Environmental Features
      greenery: "綠植",
      buildings: "建築",
      mountains: "山脈",
      cliffs: "懸崖",
      powerlines: "電線",
      sea: "大海",
      lakes: "湖泊",
      rivers: "河流",
      
      // Rooms
      entrance: "入口",
      storage: "儲物間",
      windows: "窗戶",
      
      // Directions
      north: "北",
      south: "南",
      east: "東",
      west: "西",
      
      // Analysis Results
      analysis_complete: "分析完成",
      feng_shui_report: "風水報告",
      ai_suggestion: "AI建議",
      ask_ai: "諮詢AI",
      coins_remaining: "剩餘金幣",
      
      // Membership
      current_plan: "當前方案",
      monthly: "月度會員",
      quarterly: "季度會員",
      upgrade_plan: "升級方案",
      coins: "金幣",
      transaction_history: "交易記錄",
      buy_coins: "購買金幣",
      
      // Profile
      my_profile: "我的資料",
      edit_profile: "編輯資料",
      delete_account: "刪除帳戶",
      logout: "登出",
      
      // About
      about_us: "關於我們",
      feedback: "回饋意見",
      terms_of_service: "服務條款",
      privacy_policy: "隱私政策",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
