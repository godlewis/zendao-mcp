/**
 * ZenTao API 实体类型定义
 */

// 项目实体
export interface IProject {
  id: number;
  name: string;
  code: string;
  status: string;
  begin: string;
  end: string;
  acl?: string;
  whitelist?: string;
  team?: string;
  hasProduct?: string;
  deleted?: string;
  vision?: string;
  displayCards?: string;
  fluidBoard?: string;
  uid?: string;
}

// 任务实体
export interface ITask {
  id: number;
  name: string;
  project: number;
  module?: number;
  story?: number;
  storyVersion?: number;
  design?: number;
  openedBy?: string;
  openedDate?: string;
  openedVersion?: number;
  assignedTo?: string;
  assignedDate?: string;
  email?: string;
  pri?: number;
  estimate?: number;
  estimateConsumed?: number;
  left?: number;
  deadline?: string;
  status?: string;
  subStatus?: string;
  color?: string;
  confirmed?: number;
  priOrder?: string;
  deleted?: string;
  vision?: string;
  duration?: number;
  autoChangeStatus?: number;
  strict?: number;
  uid?: string;
}

// 产品实体
export interface IProduct {
  id: number;
  name: string;
  code: string;
  line?: number;
  type?: string;
  status?: string;
  subStatus?: string;
  desc?: string;
  acl?: string;
  whitelist?: string;
  order?: string;
  vision?: string;
  deleted?: string;
  createdBy?: string;
  createdDate?: string;
  createdVersion?: string;
  owner?: string;
  orderBy?: string;
  uid?: string;
}

// 需求实体
export interface IStory {
  id: number;
  product: number;
  branch?: number;
  plan?: string;
  title: string;
  spec?: string;
  verify?: string;
  pri?: number;
  estimate?: number;
  status?: string;
  stage?: string;
  color?: string;
  hl?: number;
  linkBug?: string;
  linkCase?: string;
  childStory?: string;
  duplicateStory?: string;
  confirmStory?: number;
  needNotReview?: string;
  lines?: number;
  order?: string;
  setted?: number;
  deleted?: string;
  vision?: string;
  openedBy?: string;
  openedDate?: string;
  openedVersion?: number;
  assignedTo?: string;
  assignedDate?: string;
  uid?: string;
}

// 用户实体
export interface IUser {
  id: number;
  dept?: number;
  account: string;
  role?: string;
  realname?: string;
  nickname?: string;
  commiter?: string;
  avatar?: string;
  birthday?: string;
  gender?: string;
  score?: number;
  scoreLevel?: number;
  deleted?: string;
  locked?: string;
  join?: string;
  scoreStatus?: string;
  feedback?: string;
  ranzhi?: string;
  scoreList?: string;
  birthright?: string;
  scoreTop?: string;
  ip?: string;
  whitelist?: string;
  groups?: number[];
 visions?: string;
  deletedDate?: string;
  uid?: string;
}

// API 响应格式
export interface IApiResponse<T = any> {
  status: number;
  data: T;
  message?: string;
}

// 分页参数
export interface IPaginationParams {
  page?: number;
  limit?: number;
  orderBy?: string;
}

// 项目查询参数
export interface IProjectQueryParams extends IPaginationParams {
  status?: string;
  type?: string;
  acl?: string;
}

// 任务查询参数
export interface ITaskQueryParams extends IPaginationParams {
  projectId?: number;
  productId?: number;
  storyId?: number;
  status?: string;
  assignedTo?: string;
  pri?: number;
}

// 产品查询参数
export interface IProductQueryParams extends IPaginationParams {
  status?: string;
  type?: string;
  line?: number;
}

// 需求查询参数
export interface IStoryQueryParams extends IPaginationParams {
  productId?: number;
  branch?: number;
  status?: string;
  stage?: string;
  pri?: number;
}

// 用户查询参数
export interface IUserQueryParams extends IPaginationParams {
  dept?: number;
  role?: string;
  locked?: string;
}

// 创建项目参数
export interface ICreateProjectParams {
  name: string;
  code: string;
  begin: string;
  end?: string;
  acl?: string;
  whitelist?: string;
  team?: string;
  namePrefix?: string;
  multiply?: number;
  showSupprise?: string;
  needNotReview?: string;
}

// 创建任务参数
export interface ICreateTaskParams {
  name: string;
  project: number;
  story?: number;
  module?: number;
  type?: string;
  pri?: number;
  estimate?: number;
  left?: number;
  assignedTo?: string;
  deadline?: string;
  mailto?: string;
  desc?: string;
  base64?: number;
  files?: string;
  label?: string;
  record?: number;
  stream?: number;
  review?: string;
  uid?: string;
}

// 创建产品参数
export interface ICreateProductParams {
  name: string;
  code: string;
  line?: number;
  type?: string;
  status?: string;
  desc?: string;
  acl?: string;
  whitelist?: string;
  productUnit?: string;
  attribute?: string;
}

// 创建需求参数
export interface ICreateStoryParams {
  product: number;
  branch?: number;
  plan?: number;
  title: string;
  spec?: string;
  verify?: string;
  pri?: number;
  estimate?: number;
  category?: string;
  color?: string;
  tags?: string;
  files?: string;
  mailto?: string;
  uid?: string;
}
