
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { GetUrl, PostUrl } from "@/app/api/BaseUrl";
 
// ================== FETCH DOMAINS ==================
export const fetchDomains = createAsyncThunk(
  "landing/fetchDomains",
  async (_, { rejectWithValue }) => {
    try {
      const res = await GetUrl.get("/public/domains");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);
 
// ================== TRACK VISIT ==================
export const trackVisit = createAsyncThunk(
  "landing/trackVisit",
  async (clickType = "general-click", { rejectWithValue }) => {
    try {
      const res = await PostUrl.post("/public/track-visit", {
        page: window.location.pathname,
        clickType,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error");
    }
  }
);
 
// ================== CAPTCHA ==================
export const fetchCaptcha = createAsyncThunk(
  "landing/fetchCaptcha",
  async (_, { rejectWithValue }) => {
    try {
      const res = await GetUrl.get("/public/captcha"); // ✅ FIXED PATH
      return res.data;
    } catch (err) {
      return rejectWithValue("Captcha load failed");
    }
  }
);
 
// ================== SUBMIT INQUIRY ==================
export const submitInquiry = createAsyncThunk(
  "landing/submitInquiry",
  async (data, { rejectWithValue }) => {
    try {
      const res = await PostUrl.post("/public/inquiries", data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Submit failed");
    }
  }
);
 
const LandingSlice = createSlice({
  name: "landing",
  initialState: {
    domains: [],
    loading: false,
 
    captchaData: null,
    captchaLoading: false,
 
    inquiryLoading: false,
  },
 
  extraReducers: (builder) => {
    builder
      .addCase(fetchDomains.fulfilled, (state, action) => {
        state.domains = action.payload;
      })
 
      .addCase(fetchCaptcha.pending, (state) => {
        state.captchaLoading = true;
      })
      .addCase(fetchCaptcha.fulfilled, (state, action) => {
        state.captchaLoading = false;
        state.captchaData = action.payload;
      })
 
      .addCase(submitInquiry.pending, (state) => {
        state.inquiryLoading = true;
      })
      .addCase(submitInquiry.fulfilled, (state) => {
        state.inquiryLoading = false;
      })
      .addCase(submitInquiry.rejected, (state) => {
        state.inquiryLoading = false;
      });
  },
});
 
export default LandingSlice.reducer;