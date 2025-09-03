import React, { useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  FormOutlined,
  HomeOutlined,
  DiffOutlined,
  DownOutlined,
  UserOutlined,
  PoweroffOutlined,
  ExclamationCircleFilled,
} from "@ant-design/icons";
import {
  Button,
  Layout,
  Menu,
  theme,
  Dropdown,
  message,
  Space,
  Modal,
} from "antd";
import "./index.scss";
import logo from "@/assets/logo.png";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { removeToken } from "@/store/modules/user";
import { useDispatch } from "react-redux";

const { Header, Sider, Content } = Layout;
const { confirm } = Modal;
function Layouts() {
  const dispatch = useDispatch();
  const [collapsed, setCollapsed] = useState(false);
  // 从 Ant Design 的主题中提取出背景色和圆角半径的变量
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedKey = location.pathname;
  const handleDropdownItemClick = ({ key }) => {
    // message.info(`Click on item ${key}`);
    if (key === "2") {
      // 确认退出登录
      confirm({
        title: "警告",
        icon: <ExclamationCircleFilled />,
        content: "是否确认退出登录?",
        okText: "确定",
        okType: "danger",
        cancelText: "取消",
        onOk() {
          console.log("OK");
          // 退出登录
          dispatch(removeToken());
          navigate("/login");
        },
        onCancel() {
          console.log("Cancel");
        },
      });
    }
  };

  const menuClick = (route) => {
    navigate(route.key);
  };
  const dropItems = [
    {
      label: "个人中心",
      key: "1",
      icon: <UserOutlined />,
    },
    {
      label: "退出登录",
      key: "2",
      icon: <PoweroffOutlined />,
    },
  ];
  return (
    <>
      <Layout>
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className="logo-vertical">
            <img src={logo} className="layout-img" />
          </div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            selectedKeys={selectedKey}
            items={[
              {
                key: "/",
                icon: <HomeOutlined />,
                label: "首页",
              },
              {
                key: "/article",
                icon: <DiffOutlined />,
                label: "文章管理",
              },
              {
                key: "/publish",
                icon: <FormOutlined />,
                label: "发布文章",
              },
            ]}
            onClick={menuClick}
          />
        </Sider>
        <Layout>
          <Header style={{ padding: 0, background: colorBgContainer }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: "16px",
                width: 64,
                height: 64,
              }}
            />
            <div className="header-right">
              <Dropdown
                menu={{ items: dropItems, onClick: handleDropdownItemClick }}
              >
                <a onClick={(e) => e.preventDefault()}>
                  <Space>
                    你好, 管理员
                    <DownOutlined />
                  </Space>
                </a>
              </Dropdown>
            </div>
          </Header>
          <Content
            style={{
              margin: "24px 16px",
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {/* 二级路由出口 */}
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </>
  );
}

export default Layouts;
