# 家庭影视入口

当前版本已经支持：

- 中国戏、韩国戏、香港戏分类，首页默认打开“中国戏”。
- 通过 Supabase 数据库保存节目，电脑和手机可以看到同一份资料。
- 管理入口放在页面底部。
- 使用 Supabase 一次性邮箱链接登录，不在前端保存数据库密码。
- 输入观看网址后，由 Supabase Edge Function 读取网页的 `og:title`、`og:image`、Twitter 卡片或 HTML `<title>`，自动填入标题和缩略图。
- 网站不支持预览资料时，可以手动修改自动结果。

## 首次配置 Supabase

1. 在 Supabase SQL Editor 执行 `supabase-schema.sql`。
2. 在 Authentication → URL Configuration 中，把正式 GitHub Pages 地址加入 Site URL 和 Redirect URLs，例如 `https://jimsenglee.github.io/my-website/`。
3. 在 Authentication → Users 中确认你的管理员邮箱已经登录过。这个基础版本将所有已登录账号视为可管理账号；如果需要严格限制为一个邮箱，请把 SQL policy 的 `auth.uid()` 条件改成管理员用户 UUID，或者再建立管理员表。
4. 在 Supabase Dashboard → Edge Functions 建立函数 `fetch-metadata`，将 `supabase-functions-fetch-metadata.ts` 的内容粘贴进去并部署。Edge Function 必须在服务器端抓取网页，否则浏览器会受跨域限制。
5. 把本项目文件上传到 GitHub 仓库 `jimsenglee/my-website`，在 Settings → Pages 选择 `main` 分支和 root 目录。

如果使用 Supabase CLI，命令可以是：

```powershell
supabase login
supabase link --project-ref ilnetcgjlxavmkaaystm
supabase functions new fetch-metadata
supabase functions deploy fetch-metadata --no-verify-jwt
```

## 安全提醒

你在对话中公开了数据库密码。请马上在 Supabase 项目设置中重置数据库密码，并不要把新的数据库密码、service-role key 或 PostgreSQL 连接字符串放入 `index.html`、`app.js` 或 GitHub。浏览器端只能使用 publishable/anon key；数据库访问安全依靠 Row Level Security 策略。

## Supabase 是否会自动关闭

Supabase 免费项目可能会因长期没有活动而暂停，具体规则以 Supabase 当前公告和项目控制台显示为准。每天访问网站通常会产生活动，但不能把“每天访问”当作永久不暂停的保证。网站本身托管在 GitHub Pages 时仍然可以打开，只是数据库功能会在项目暂停时暂时不可用。恢复项目后，数据不会因为正常暂停而丢失。

## 本地预览

双击 `index.html` 可以看页面；正式测试 Supabase 登录和 Edge Function 时，建议使用 HTTP 服务器：

```powershell
python -m http.server 8080
```

然后打开 `http://localhost:8080`，并将这个本地地址加入 Supabase Redirect URLs。

请只添加你有权分享的合法观看入口。这个项目只保存并打开网址，不下载、转发或绕过任何视频服务的访问控制。
