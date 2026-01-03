
/**
 * 平台抽象层 (Platform Bridge)
 * 用于屏蔽浏览器 API 和小程序 API 的差异
 */

// Fix: Declare global 'wx' constant to satisfy the TypeScript compiler for WeChat Mini Program environment variables.
declare const wx: any;

export const storage = {
  get: (key: string) => {
    try {
      // Fix: Check for 'wx' global before calling getStorageSync
      // 优先从小程序环境获取，否则从 localStorage 获取
      return (typeof wx !== 'undefined') ? wx.getStorageSync(key) : localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  },
  set: (key: string, value: string) => {
    try {
      // Fix: Check for 'wx' global before calling setStorageSync
      (typeof wx !== 'undefined') ? wx.setStorageSync(key, value) : localStorage.setItem(key, value);
    } catch (e) {}
  },
  remove: (key: string) => {
    try {
      // Fix: Check for 'wx' global before calling removeStorageSync
      (typeof wx !== 'undefined') ? wx.removeStorageSync(key) : localStorage.removeItem(key);
    } catch (e) {}
  }
};

export const location = {
  getCurrent: (): Promise<{lat: number, lng: number}> => {
    return new Promise((resolve, reject) => {
      // Fix: Check for 'wx' global before calling getLocation
      if (typeof wx !== 'undefined') {
        // 小程序定位
        wx.getLocation({
          type: 'gcj02',
          success: (res: any) => resolve({ lat: res.latitude, lng: res.longitude }),
          fail: reject
        });
      } else {
        // 浏览器定位
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
          reject
        );
      }
    });
  }
};

export const ui = {
  showToast: (title: string) => {
    // Fix: Check for 'wx' global before calling showToast
    if (typeof wx !== 'undefined') {
      wx.showToast({ title, icon: 'none' });
    } else {
      alert(title);
    }
  }
};
