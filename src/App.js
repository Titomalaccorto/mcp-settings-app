import React, { useState } from 'react';
import { Layout, Menu, Breadcrumb, Button, Input, Radio, Card, Table, Tag, Select, Collapse, Badge, Avatar } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  InfoCircleOutlined,
  BellOutlined,
  QuestionCircleOutlined,
  SettingOutlined,
  DownOutlined,
  CloseOutlined
} from '@ant-design/icons';
import './App.css';

const { Header, Content, Sider } = Layout;
const { Panel } = Collapse;
const { Option } = Select;

function App() {
  const [protocol, setProtocol] = useState('HTTP');

  const upstreamColumns = [
    {
      title: () => (
        <>
          API <InfoCircleOutlined style={{ marginLeft: 4, color: '#999' }} />
        </>
      ),
      dataIndex: 'api',
      key: 'api',
    },
    {
      title: () => (
        <>
          Upstream URL <InfoCircleOutlined style={{ marginLeft: 4, color: '#999' }} />
        </>
      ),
      dataIndex: 'url',
      key: 'url',
    },
    {
      title: () => (
        <>
          TLS <InfoCircleOutlined style={{ marginLeft: 4, color: '#999' }} />
        </>
      ),
      dataIndex: 'tls',
      key: 'tls',
    },
    {
      title: 'Route label',
      dataIndex: 'route',
      key: 'route',
    },
    {
      title: '',
      key: 'actions',
      render: () => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button type="text" icon={<EditOutlined />} size="small" />
          <Button type="text" icon={<DeleteOutlined />} size="small" />
        </div>
      ),
    },
  ];

  const upstreamData = [
    {
      key: '1',
      api: 'Weather API',
      url: 'http://www.weather-api.com/test',
      tls: 'N/A',
      route: 'Route 1',
    },
    {
      key: '2',
      api: 'Petstore API from',
      url: 'http://www.petstore-api-aws.com/test',
      tls: 'N/A',
      route: 'Route 2',
    },
  ];

  const toolMappingColumns = [
    {
      title: 'AI Tool name',
      dataIndex: 'toolName',
      key: 'toolName',
    },
    {
      title: 'Resource',
      dataIndex: 'resource',
      key: 'resource',
    },
    {
      title: 'Method',
      dataIndex: 'method',
      key: 'method',
      render: (method) => {
        const colors = {
          'GET': '#1890ff',
          'POST': '#52c41a',
        };
        return <Tag color={colors[method]} style={{ borderRadius: '4px' }}>{method}</Tag>;
      },
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (text) => <span style={{ color: '#666' }}>{text}</span>,
    },
  ];

  const weatherToolData = [
    {
      key: '1',
      toolName: 'get_location',
      resource: '/current',
      method: 'GET',
      description: 'Returns real-time weather (temp, humidity, wind) fo...',
    },
    {
      key: '2',
      toolName: 'post_location',
      resource: '/location',
      method: 'POST',
      description: 'Returns real-time weather (temp, humidity, wind)...',
    },
    {
      key: '3',
      toolName: 'get_location',
      resource: '/location',
      method: 'GET',
      description: 'Returns real-time weather (temp, humidity, wind)...',
    },
    {
      key: '4',
      toolName: 'post_location',
      resource: '/current',
      method: 'GET',
      description: 'Returns real-time weather (temp, humidity, wind) fo...',
    },
    {
      key: '5',
      toolName: 'get_location',
      resource: '/location',
      method: 'POST',
      description: 'Returns real-time weather (temp, humidity, wind) fo...',
    },
    {
      key: '6',
      toolName: 'post_location',
      resource: '/location',
      method: 'GET',
      description: 'Returns real-time weather (temp, humidity, wind) fo...',
    },
  ];

  const leftMenuItems = [
    {
      key: 'api-manager',
      label: 'API Manager',
      type: 'group',
    },
    {
      key: 'instances',
      label: 'Agent & Tool Instances',
    },
    {
      key: 'mcp-summary',
      label: 'MCP Summary',
    },
    {
      key: 'alerts',
      label: 'Alerts',
    },
    {
      key: 'contracts',
      label: 'Contracts',
    },
    {
      key: 'policies',
      label: 'Policies',
    },
    {
      key: 'message-logs',
      label: 'Message Logs',
    },
    {
      key: 'sla-tiers',
      label: 'SLA Tiers',
    },
    {
      key: 'settings',
      label: 'Settings',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Top Header */}
      <Header style={{
        background: '#fff',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #f0f0f0',
        height: '56px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '24px', height: '24px', background: '#1890ff', borderRadius: '4px' }}></div>
            <span style={{ fontWeight: 500 }}>Salesforce</span>
          </div>

          <Menu mode="horizontal" style={{ border: 'none', flex: 1 }} selectedKeys={[]}>
            <Menu.SubMenu key="integrations" title={<span>Integrations <DownOutlined style={{ fontSize: '10px' }} /></span>} />
            <Menu.SubMenu key="apis" title={<span>APIs <DownOutlined style={{ fontSize: '10px' }} /></span>} />
            <Menu.SubMenu key="agents" title={<span>Agents & Tools <DownOutlined style={{ fontSize: '10px' }} /></span>} />
            <Menu.SubMenu key="automations" title={<span>Automations <DownOutlined style={{ fontSize: '10px' }} /></span>} />
            <Menu.SubMenu key="runtimes" title={<span>Runtimes <DownOutlined style={{ fontSize: '10px' }} /></span>} />
          </Menu>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Button type="text" icon={<QuestionCircleOutlined />} />
          <Button type="text" icon={<SettingOutlined />} />
          <Badge dot>
            <Button type="text" icon={<BellOutlined />} />
          </Badge>
          <Menu mode="horizontal" style={{ border: 'none' }} selectedKeys={[]}>
            <Menu.SubMenu
              key="user"
              title={
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>Mythical</span>
                  <Avatar size={32} style={{ background: '#1890ff' }}>M</Avatar>
                </div>
              }
            />
          </Menu>
        </div>
      </Header>

      <Layout>
        {/* Left Sidebar */}
        <Sider
          width={200}
          style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}
        >
          <div style={{ padding: '16px' }}>
            <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', background: '#1890ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '10px' }}>
                A
              </div>
              <span style={{ fontWeight: 500 }}>API Manager</span>
            </div>

            <Input placeholder="Sandbox" style={{ marginBottom: '16px' }} />

            <div style={{ fontSize: '11px', color: '#999', marginBottom: '8px', marginLeft: '16px' }}>
              ← Agent & Tool Instances
            </div>

            <Menu
              mode="inline"
              defaultSelectedKeys={['settings']}
              style={{ border: 'none' }}
              items={leftMenuItems}
            />
          </div>
        </Sider>

        {/* Main Content */}
        <Layout style={{ padding: '24px' }}>
          <Content style={{ background: '#fff', padding: '24px', minHeight: 280 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <Breadcrumb style={{ marginBottom: '8px' }}>
                  <Breadcrumb.Item href="#">Agent & Tool Instances</Breadcrumb.Item>
                  <Breadcrumb.Item href="#">Bank of America MCP</Breadcrumb.Item>
                  <Breadcrumb.Item>Settings</Breadcrumb.Item>
                </Breadcrumb>
              </div>
              <Button type="default">Actions</Button>
            </div>

            {/* Runtime Section */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Runtime</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '16px', marginBottom: '16px' }}>
                <span style={{ color: '#666' }}>Runtime type</span>
                <span>Flex Gateway</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '16px' }}>
                <span style={{ color: '#666' }}>Gateway</span>
                <div>
                  <a href="#" style={{ marginRight: '12px' }}>different-feathers</a>
                  <Button size="small">Select different gateway</Button>
                </div>
              </div>
            </div>

            {/* APIs Section */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 500 }}>APIs</h3>
                <Button type="link" icon={<EditOutlined />} />
              </div>

              <Card style={{ marginBottom: '16px' }}>
                <h4 style={{ fontWeight: 500, marginBottom: '8px' }}>Weather API</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '8px', fontSize: '13px', color: '#666' }}>
                  <span>Asset Type</span>
                  <span style={{ color: '#000' }}>RAML/OAS</span>
                  <span>API version</span>
                  <span style={{ color: '#000' }}>v1</span>
                  <span>Asset version</span>
                  <span style={{ color: '#000' }}>1.0.0</span>
                  <span>Selected instance</span>
                  <span style={{ color: '#000' }}>weather API US</span>
                </div>
              </Card>

              <Card>
                <h4 style={{ fontWeight: 500, marginBottom: '8px' }}>Petstore API from AWS</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '8px', fontSize: '13px', color: '#666' }}>
                  <span>Asset Type</span>
                  <span style={{ color: '#000' }}>RAML/OAS</span>
                  <span>API version</span>
                  <span style={{ color: '#000' }}>v1</span>
                  <span>Asset version</span>
                  <span style={{ color: '#000' }}>1.0.0</span>
                  <span>Selected instance</span>
                  <span style={{ color: '#000' }}>Payment Gateway API Instance 1</span>
                </div>
              </Card>
            </div>

            {/* Downstream Section */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Downstream</h3>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span>Protocol</span>
                  <InfoCircleOutlined style={{ fontSize: '12px', color: '#999' }} />
                </div>
                <Radio.Group value={protocol} onChange={(e) => setProtocol(e.target.value)}>
                  <Radio value="HTTP">HTTP</Radio>
                  <Radio value="HTTPS">HTTPS</Radio>
                </Radio.Group>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ color: '#666', marginBottom: '8px' }}>
                  TLS Context for inbound traffic
                  <div style={{ fontSize: '12px', color: '#999' }}>(Optional)</div>
                </div>
                <Button type="link" style={{ padding: 0 }}>+ Add TLS Context</Button>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span style={{ color: '#000' }}>Port</span>
                  <InfoCircleOutlined style={{ fontSize: '12px', color: '#999' }} />
                  <span style={{ color: 'red' }}>*</span>
                </div>
                <Input value="8081" style={{ maxWidth: '400px' }} />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span style={{ color: '#000' }}>Base path</span>
                  <InfoCircleOutlined style={{ fontSize: '12px', color: '#999' }} />
                  <span style={{ color: 'red' }}>*</span>
                </div>
                <Input value="/flights" style={{ maxWidth: '400px' }} />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span>API instance label</span>
                  <InfoCircleOutlined style={{ fontSize: '12px', color: '#999' }} />
                  <div style={{ fontSize: '12px', color: '#999' }}>(Optional)</div>
                </div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>
                  Recommended if you have multiple managed instances of the same API
                </div>
                <Input value="internal" style={{ maxWidth: '600px' }} />
              </div>

              <div>
                <Button type="link" style={{ padding: 0 }}>
                  Advanced options <DownOutlined style={{ fontSize: '10px' }} />
                </Button>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                  Optionally, configure Request Timeout, Consumer endpoint, Client provider, and API instance label.
                </div>
              </div>
            </div>

            {/* Upstream Section */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px' }}>Upstream</h3>

              <div style={{ background: '#e6f4ff', border: '1px solid #91caff', padding: '12px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <InfoCircleOutlined style={{ color: '#1890ff' }} />
                  <span style={{ fontSize: '13px' }}>
                    Editing the Upstream configuration will redeploy the MCP Server, which may cause temporary service interruptions.
                  </span>
                </div>
                <Button type="text" icon={<CloseOutlined />} size="small" />
              </div>

              <Table
                columns={upstreamColumns}
                dataSource={upstreamData}
                pagination={false}
                size="small"
                style={{ marginBottom: '16px' }}
              />
            </div>

            {/* MCP Tools & Mapping Section */}
            <div style={{ marginBottom: '80px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 500 }}>MCP tools & mapping</h3>
                <Button type="link" icon={<EditOutlined />} />
              </div>

              <Collapse
                defaultActiveKey={['1']}
                expandIconPosition="start"
                style={{ background: '#fff', border: '1px solid #d9d9d9' }}
              >
                <Panel
                  header={
                    <div>
                      <strong>Weather API</strong>
                      <span style={{ color: '#666', marginLeft: '8px' }}>6 Tools Enabled</span>
                    </div>
                  }
                  key="1"
                >
                  <div style={{ marginBottom: '16px', display: 'flex', gap: '16px' }}>
                    <div>
                      <span style={{ marginRight: '8px' }}>Method</span>
                      <Select defaultValue="Any" style={{ width: 120 }}>
                        <Option value="Any">Any</Option>
                        <Option value="GET">GET</Option>
                        <Option value="POST">POST</Option>
                      </Select>
                    </div>
                    <div>
                      <span style={{ marginRight: '8px' }}>Resource</span>
                      <Select defaultValue="Any" style={{ width: 120 }}>
                        <Option value="Any">Any</Option>
                      </Select>
                    </div>
                  </div>

                  <Table
                    columns={toolMappingColumns}
                    dataSource={weatherToolData}
                    pagination={false}
                    size="small"
                  />
                  <Button type="link" style={{ marginTop: '8px' }}>Load more</Button>
                </Panel>

                <Panel
                  header={
                    <div>
                      <strong>Weather API</strong>
                      <span style={{ color: '#666', marginLeft: '8px' }}>6 Tools Enabled</span>
                    </div>
                  }
                  key="2"
                >
                  <div style={{ marginBottom: '16px', display: 'flex', gap: '16px' }}>
                    <div>
                      <span style={{ marginRight: '8px' }}>Method</span>
                      <Select defaultValue="Any" style={{ width: 120 }}>
                        <Option value="Any">Any</Option>
                        <Option value="GET">GET</Option>
                        <Option value="POST">POST</Option>
                      </Select>
                    </div>
                    <div>
                      <span style={{ marginRight: '8px' }}>Resource</span>
                      <Select defaultValue="Any" style={{ width: 120 }}>
                        <Option value="Any">Any</Option>
                      </Select>
                    </div>
                  </div>

                  <Table
                    columns={toolMappingColumns}
                    dataSource={weatherToolData}
                    pagination={false}
                    size="small"
                  />
                  <Button type="link" style={{ marginTop: '8px' }}>Load more</Button>
                </Panel>
              </Collapse>
            </div>

            {/* Confirm Changes Button */}
            <div style={{
              position: 'fixed',
              bottom: '24px',
              right: '240px',
              zIndex: 1000
            }}>
              <Button type="primary" size="large" style={{ borderRadius: '20px', paddingLeft: '32px', paddingRight: '32px' }}>
                Confirm changes
              </Button>
            </div>
          </Content>
        </Layout>

        {/* Right Sidebar - On this page */}
        <Sider
          width={200}
          style={{ background: '#fff', borderLeft: '1px solid #f0f0f0', padding: '24px 16px' }}
        >
          <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '12px', color: '#000' }}>
            On this page:
          </div>
          <Menu
            mode="inline"
            style={{ border: 'none', fontSize: '13px' }}
            items={[
              { key: 'runtime', label: 'Runtime' },
              { key: 'apis', label: 'APIs' },
              { key: 'downstream', label: 'Downstream' },
              { key: 'upstream', label: 'Upstream' },
              { key: 'mcp-tools', label: 'MCP tools & mapping' },
            ]}
          />
        </Sider>
      </Layout>
    </Layout>
  );
}

export default App;
