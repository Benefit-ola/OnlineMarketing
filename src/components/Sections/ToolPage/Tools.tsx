export default function Tools() {
  const tools = [
    {
      title: "Through my lens",
      category: "Camera Gear",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANgjdXfflzltECVOK_WVIsb5J64A1Ru2hVhWed6--pU_zg01LyMuMaq0UdPBiKINMV754P83PA7FiTaiUUkRd0iBrIlVtX1hbO-LnsxsEsu7CVp7aovEzPclO4jImFs8qv_GhFt0fnId5V-54GmfgX8waU03mWnsjoaVQjdU5yTNIVFR_DFStOx9VSi6DWhUI_qJlze_g2g5NYHd_mYo9DwlrLPURIEPWX5S3GsPR27qJfmW3uaQa_wI9gRuvoaC9hdTaMW-N5jEI",
    },
    {
      title: "Meta Suite",
      category: "Management",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3ketczJnZM2M22hARiNJDIiNUGFRr-yeomYJ4V6-4qDmNvqcUIdhOgkATMTvYLpi3nmN2x-Z1DkMc_ronuvHmkrcRABku6U4MRma1Dz6ppX99tkhZWEY9n85h8pOHT17eSPRiEN_CPoXdHAhvvGLcDi8h32UaVU0p9PbjRRXscgjr5VOJ4A5yQilLwCsHcz2CI6bSoLTL3i3Va7c4cZz5FY-DFC40ooTmYRzuI8J03RBdkQ7U0PIP4jXZuWoRuy9OhNvu8Ouk1Nw",
    },
    {
      title: "Canva",
      category: "Visual Design",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmcuy8hUpLMxuRshMeK9G4J_p4W9cubJdrOIVljPS6-paCiF3lUev4nVMTLoWaz9a86dgedNaVBV3IqkJphxMhQNbM1ckCf4eaDWDbVZCxof86ImprStfewNduZFn9kMO_2_uFoq6lxe7vgBOff8X1yUlJRVORBrUo1sy-ISei9bZ6ufe0eY8VzNknuj3dMT3seK_mErR7lqQLnWZ5z6G_oNSaD_T-PnY92oAgS-RnKwcJHPRcsQypl8h67zo1r4OwPHaD2HIcwuE",
    },
    {
      title: "Capcut",
      category: "Video Editor",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbFcjc6yIK2Ece1p2ag-UfjJ3zAE554l6O_N4QxIGMIviFqXdtJ2Sr9N6YS-xg3OiZN6opLeLX1EaTjjfNRtdlEk-GpeDqnsTUKBesZTaE5uo8qzJhzhlPN9zulWNQWgdPbXHXBQF0kmRHNAUKnZJC8K4nhof2VtJvs7ctxwE9c2fGWBE2wkYADCoXFTE_v8CgrDN7diHSkcXsDlRIf8yUvt8w5SKtbZlxFgXhA9IlkNlGzBE8O9sNBtd1W6jtB2DNL91Igc1hrJw",
    },
    {
      title: "Notion Planner",
      category: "Organization",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG2aPQnlqmqSG0-MwY9lcxbKT8xzuJLrKSmStf205Xc2XNOzwcFqIZUgM24PYg73ZPziQ3kiRof7g9BWyeKUJmz3a9mWFO6I9mCJh5CNf8n_xAfiUWKtkjirfnv1PMEh33cmU81UiDLIDRGj7GRcxpVBjZSgj2PN9UyPzg8c4eR_ODT-_VOz_5KTDLgPscjVZ8bLF-qwVIxRhwLfYFZt9vtYZ7CO2skQa1s-XW5K0LUSmgyVLkA8tqJekS7jaEh8SUzN-ZyZcOMMg",
    },
    {
      title: "Google Workspace",
      category: "Productivity",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Ol1vQYXyINn3mgsvCPWLeXbMR7jkK1cLq--MX-4VVbssJvE8Wm6zIvQUzaSOtnDU3_QXIN1lECg9vawU6Tf8nxAis8QwKLyoPh88iGBLl_qaeSOTNsCMOB_R25jSxnzW81mWwwLC8HOTi746m8cN2rrLhQCyDvronfSwiBQ0rIqpq33hiIL5QNRn0xfju_6H6WLouzLbF9edS0WbhJbJ6uutiAljzlUsf1GyIWhKon-ODnKQ37XVN8JICxZ1ZTPWil3H-CLnw2A",
    },
    {
      title: "Microsoft Copilot",
      category: "AI Assistant",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeBy0fIspRMhQ6OjKnPZPl5j-XjUQZh26iP5MFBaXM4EJ333GGd5agedxRDThA6PDjilIx49gGE_S6rMrAyoiuRVP_K74xH7UGgfh_8MnjKZJPfXSJt-4FBSpfLSo2klf5XbXMoWYjaR3V2jmwmg4s1rohUTSNY-Os7WazOFO_XqjDY3sV9xyQg2S4wnlKHtG6JpkrOfkzJbWrmKvet8kQNchR746E7vooSFk2Locz5Hew0wGafrEd0uz4lZUpXyKs_KT3ZRILdlk",
    },
    {
      title: "TikTok Analytics",
      category: "Insights",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsCIsygwd8dLIJ-c5Vwc242F1GoDXwDR3QdTBA-mP6l-TWFx5KJVBAq5UJupKV5vbXXivfbQqZZTRQ3c5pUpJLEAinO1C1TFe4L2D-NDc0htt4qiWGoX6yXoCpskAfQBZFlJU8cfxYGZwYVFbHkZ2IFEhulLKEvkbo2wjBW4H48y-Dmzv10574AHORfi_pJKPdsGIDkJO_CiuhA7sm97l2azfxgzQCvtnzriHxmhTayCD7HyAhv-8tWU8nbGjuO69cdQ1Hf6r3Kbo",
    },
  ];

  return (
    <main className="pt-40 pb-32 px-8 md:px-24 max-w-screen-2xl mx-auto min-h-screen flex flex-col items-center">
      <header className="mb-24 text-center">
        <h1 className="text-[8vw] md:text-8xl lg:text-9xl leading-none uppercase tracking-tighter font-light">
          TOOLS I USE
        </h1>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-12 gap-y-20 w-full max-w-6xl mx-auto">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-32 h-40 md:w-40 md:h-52 mb-6 overflow-hidden flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500">
              <img
                src={tool.img}
                alt={tool.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="italic text-xl mb-1">{tool.title}</h3>
            <span className="uppercase text-[10px] tracking-[0.2em] text-gray-500">
              {tool.category}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
