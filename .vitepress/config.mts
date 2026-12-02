import { defineConfig } from "vitepress";
import container from "markdown-it-container";

const base = "/Live2D-Studio-Docs/";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "zh-CN",
  title: "Live2D-Studio-Docs",
  base,
  description: "你的首页，由你定义",
  head: [
    [
      "link",
      { rel: "icon", type: "image/png", href: `${base}images/favicon.png` },
    ],
  ],
  markdown: {
    config: (md) => {
      md.use(container, "cols", {
        render: (tokens, idx) =>
          tokens[idx].nesting === 1 ? '<div class="md-cols">\n' : "</div>\n",
      });

      md.use(container, "col", {
        render: (tokens, idx) => {
          if (tokens[idx].nesting !== 1) return "</div>\n";

          const classes = ["md-col"];
          for (const flag of tokens[idx].info.trim().split(/\s+/)) {
            if (flag === "hcenter") classes.push("md-col-hcenter");
            else if (flag === "vcenter") classes.push("md-col-vcenter");
          }

          return `<div class="${classes.join(" ")}">\n`;
        },
      });
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/images/favicon.png",

    nav: [
      { text: "文档", link: "/docs/introduction" },
      { text: "Atlas", link: "https://mrkinte.github.io/Atlas-Docs" },
    ],

    sidebar: [
      {
        text: "说明文档",
        items: [
          { text: "介绍", link: "/docs/introduction" },
          { text: "安装与运行", link: "/docs/installation" },
          { text: "编辑器指南", link: "/docs/studio" },
          { text: "桌宠", link: "/docs/pet" },
          { text: "动态壁纸", link: "/docs/wallpaper" },
          { text: "配置文件", link: "/docs/configuration" },
          { text: "Atlas 清单格式", link: "/docs/manifest" },
          { text: "常见问题", link: "/docs/faq" },
        ],
      },
    ],

    socialLinks: [{ icon: "github", link: "https://github.com/Mrkinte/Live2D-Studio" }],

    footer: {
      message: "Powered by mrkinte",
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '重置搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '输入',
                  navigateText: '导航',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            }
          }
        }
      }
    }
  },
});
