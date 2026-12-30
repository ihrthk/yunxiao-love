# 云骁的小乐园（yunxiao.love）

[yunxiao.love](https://yunxiao.love/) 首页的**导航站**：把给孩子做的各个小网站汇在一页，点一下就开玩。

| 站点 | 地址 | 是什么 |
| --- | --- | --- |
| 一笔画 Stroke Park | <https://yunxiao.love/stroke-park/> | 儿童简笔画分步教程，[源码](https://github.com/ihrthk/stroke-park) |
| 高铁英语 Rail English | <https://yunxiao.love/rail-english/> | 坐一趟高铁学英语的小游戏 |
| Little Builders 工地小镇 | <https://yunxiao.love/little-builders/> | 开工程车学英语的 3D 小游戏，[fork 自原作者](https://github.com/Mickxuanyuan/LittleBuilders) |

- 免费、不用注册，手机、平板、电脑都能用
- 纯静态页面，没有任何依赖，也不收集任何数据
- 页面只有 15 KB 左右，样式和脚本都写在这一个文件里

## 目录结构

```
yunxiao-love/
├── sites.mjs          站点清单：导航页上有哪些站，全在这里
├── src/
│   ├── style.css      页面样式
│   └── app.js         一笔画封面的描线动画
├── scripts/
│   ├── build.mjs      构建：拼出 dist/index.html 和 dist/404.html
│   ├── assets.mjs     生成图标和分享图（要用到本机的 Chrome）
│   └── serve.mjs      本地预览
├── public/            封面图、图标、缓存设置，原样发布
├── wrangler.jsonc     Cloudflare 部署配置
└── dist/              构建结果，不进仓库
```

## 本地开发

```bash
npm run build      # 构建，结果在 dist/
npm run preview    # 本地预览：http://localhost:8787/
npm run assets     # 改了站点清单里的名字、封面之后，重新生成分享图
```

不需要 `npm install`，这个项目没有依赖。

## 加一个站

1. 在 `sites.mjs` 的 `sites` 里照着加一条：名字、地址、一句话介绍、标签、主色。
2. 放一张封面图到 `public/art/`。封面是 8:5 的横图，`cover.type` 写 `image` 就是当普通图片放。
3. 如果新站也是挂在 `yunxiao.love` 的子路径下，到那个站的 `wrangler.jsonc` 里确认它的路由还在（它比本站的路由更长，会优先匹配，不用改本站）。
4. `npm run build` 后打开 `npm run preview` 看效果，再 `npm run assets` 更新分享图。

## 发布

```bash
npm run deploy
```

先构建，再用 Wrangler 发布到 Cloudflare。没有自动部署，推代码之后要手动跑一次。

- **Wrangler 必须直连**，不要走代理，否则连不上 Cloudflare：

  ```bash
  unset https_proxy http_proxy all_proxy ALL_PROXY
  npm run deploy
  ```

- 登录过期了就重新 `wrangler login`。
- 发布之后核对三件事：首页能打开；`/stroke-park/` 和 `/rail-english/` 仍然正常；随便开一个不存在的地址会看到 404 页。

## 地址是怎么分的

`yunxiao.love` 这个域名下，各个站各自是一个 Cloudflare 项目，靠路由（网址前缀）分活：

```
yunxiao.love/*              本站（导航页、404 页）
yunxiao.love/stroke-park*   一笔画
yunxiao.love/rail-english*  高铁英语
```

前缀更长的路由优先，所以两个子站不受本站影响。
