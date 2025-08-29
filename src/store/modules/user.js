import { createSlice } from "@reduxjs/toolkit";
import http from '@/utils/http'

// 定义用户store
const userStore = createSlice({
    name: 'user',
    initialState: {
        token: localStorage.getItem('token') || '',
    },
    reducers: {
        // 同步修改token方法
        setToken(state, action) {
            state.token = action.payload
            localStorage.setItem('token', action.payload)
        }
    }
})

const { setToken } = userStore.actions

// 异步修改token方法
const fetchLogin = (loginForm) => {
    return async (dispatch) => {
        const res = await http.post('/authorizations', loginForm)
        if (res.code === 200) {
            dispatch(setToken(res.data.token))
        }
    }
}

// 导出异步方法
export { fetchLogin }
// 导出store
export default userStore.reducer