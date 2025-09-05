import { Breadcrumb, Button, Form, Input, Select, message } from "antd";
import { HomeOutlined, FormOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill-new";
import "react-quill/dist/quill.snow.css"; // 样式
import "./index.scss";
import http from "@/utils/http";
import { useEffect, useState } from "react";

const Publish = () => {
  const [editForm] = Form.useForm();
  // 频道列表
  const [channels, setChannels] = useState([]);
  useEffect(() => {
    http.get("/channels").then((res) => {
      setChannels(res.data.channels);
    });
  }, []);
  const onFinish = (values) => {
    console.log("Success:", values);
    const { channel_id, content, title } = values;
    const params = {
      channel_id,
      content,
      title,
      type: 1,
      cover: {
        type: 1,
        images: [],
      },
    };
    http
      .post("/mp/articles?draft=false", params)
      .then((res) => {
        console.log(res);
        if (res.message === "OK") {
          message.success("发布成功！");
          editForm.resetFields();
        } else {
          message.error(res.message || "发布失败！");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };
  const onReset = () => {
    editForm.resetFields();
  };
  return (
    <div className="publish">
      {/* 面包屑导航 */}
      <Breadcrumb
        items={[
          {
            title: (
              <>
                <HomeOutlined />
                <span>首页</span>
              </>
            ),
          },
          {
            title: (
              <>
                <FormOutlined />
                <span>发布文章</span>
              </>
            ),
          },
        ]}
      />
      <Form
        name="basic"
        form={editForm}
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 1000 }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          label="标题"
          name="title"
          rules={[{ required: true, message: "请输入标题!" }]}
        >
          <Input placeholder="请输入标题" />
        </Form.Item>

        <Form.Item
          label="频道"
          name="channel_id"
          rules={[{ required: true, message: "请选择一个频道!" }]}
        >
          <Select showSearch placeholder="请选择频道" optionFilterProp="label">
            {channels.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                {item.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item label="内容" name="content">
          <ReactQuill
            className="publish-quill"
            theme="snow"
            placeholder="请输入文章内容"
          />
        </Form.Item>

        <Form.Item label={null}>
          <Button
            htmlType="button"
            onClick={onReset}
            style={{ marginRight: 10 }}
          >
            重置
          </Button>
          <Button type="primary" htmlType="submit">
            发布文章
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};
export default Publish;
