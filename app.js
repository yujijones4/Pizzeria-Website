/* Built from the .jsx files (Chrome, HeroMarquee, PizzaPage, MenuPage, CustomizeDialog, CartDrawer, App). Rebuild after editing them. */

/* Chrome.jsx */
(() => {
  const {
    RailNav,
    SiteHeader,
    Dialog,
    Input
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  const fmt = window.PZ_FMT;
  function SiteChrome({
    route,
    menuOpen,
    setMenuOpen,
    onSearch,
    cartCount,
    onCart,
    onNav
  }) {
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "kit-rail"
    }, React.createElement(RailNav, {
      menuOpen: menuOpen,
      onMenuClick: () => setMenuOpen(!menuOpen),
      onSearchClick: onSearch
    })), menuOpen && React.createElement(MenuOverlay, {
      route: route,
      cartCount: cartCount,
      onNav: onNav
    }), React.createElement(SiteHeader, {
      className: "kit-header",
      brandName: D.brand.name,
      tagline: D.brand.tagline,
      cartCount: cartCount,
      onCartClick: onCart,
      onBrandClick: () => onNav("pizza"),
      onCtaClick: () => onNav("menu")
    }));
  }
  function MenuOverlay({
    route,
    cartCount,
    onNav
  }) {
    const links = [["pizza", "Our pizza", "The Margherita, start to finish"], ["menu", "The menu", "See all nine pies here"], ["about", "About us", "The shop and the oven"], ["order", "Your order", cartCount ? cartCount + " in the bag" : "Watchu feeling?"]];
    return React.createElement("div", {
      className: "kit-overlay"
    }, React.createElement("nav", {
      className: "kit-overlay__nav"
    }, links.map(([id, label, note]) => React.createElement("button", {
      key: id,
      className: "kit-overlay__link",
      "aria-current": route === id ? "page" : undefined,
      onClick: () => onNav(id)
    }, label, React.createElement("small", null, note)))));
  }
  function SearchDialog({
    onClose,
    onPick
  }) {
    const [q, setQ] = React.useState("");
    const term = q.trim().toLowerCase();
    const res = term ? D.items.filter(i => (i.name + " " + i.desc).toLowerCase().includes(term)) : D.items.filter(i => i.badge);
    return React.createElement(Dialog, {
      size: "sm",
      eyebrow: "Hungry for something?",
      title: "Search",
      onClose: onClose
    }, React.createElement("div", {
      className: "srch"
    }, React.createElement(Input, {
      icon: "search",
      placeholder: "Try \u201Choney\u201D or \u201Cfries\u201D",
      value: q,
      onChange: e => setQ(e.target.value),
      autoFocus: true
    }), React.createElement("span", {
      className: "pz-field__label"
    }, term ? res.length + " found" : "Popular right now"), React.createElement("div", {
      className: "srch__list"
    }, res.slice(0, 6).map(i => React.createElement("button", {
      key: i.id,
      className: "srch__item",
      onClick: () => onPick(i)
    }, React.createElement("span", null, i.name), React.createElement("span", null, fmt(i.price)))), term && !res.length && React.createElement("p", {
      className: "pz-small"
    }, "Nothing by that name. Yet."))));
  }
  Object.assign(window, {
    SiteChrome,
    SearchDialog
  });
})();

/* HeroMarquee.jsx */
(() => {
  const {
    Headline,
    ScriptLabel,
    Button
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  const fmt = window.PZ_FMT;
  function HeroMarquee({
    onPick,
    onMenu
  }) {
    const pies = D.items.filter(i => i.cat === "pizza" && i.img);
    const set = [...pies, ...pies];
    const total = D.items.filter(i => i.cat === "pizza").length;
    return React.createElement("section", {
      className: "hero"
    }, React.createElement("div", {
      className: "hero__head"
    }, React.createElement(ScriptLabel, null, "Wood-fired pizza, handcrafted excellence.")), React.createElement(Headline, {
      level: "mega",
      align: "center",
      className: "hero__word"
    }, D.brand.name), React.createElement("div", {
      className: "hero__marquee",
      "aria-label": "Our pizzas"
    }, React.createElement("div", {
      className: "hero__track"
    }, [0, 1].map(half => set.map((p, i) => React.createElement("button", {
      key: half + "-" + i,
      type: "button",
      className: "hero__pie",
      onClick: () => onPick(p),
      "aria-hidden": half === 1 ? true : undefined,
      tabIndex: half === 1 ? -1 : 0
    }, React.createElement("span", {
      className: "hero__disc"
    }, React.createElement("img", {
      src: p.img,
      alt: half ? "" : p.name,
      className: "hero__img",
      style: {
        animationDelay: -(i * 4.4) + "s"
      }
    })), React.createElement("span", {
      className: "hero__cap"
    }, React.createElement("span", {
      className: "hero__name"
    }, p.name))))))), React.createElement("div", {
      className: "hero__foot"
    }, React.createElement("p", {
      className: "pz-lead"
    }, "All handcrafted and made at an order\u2019s notice. See our menu for all options."), React.createElement("div", {
      className: "hero__ctas"
    }, React.createElement(Button, {
      size: "lg",
      onClick: onMenu
    }, "Order now"), React.createElement(Button, {
      size: "lg",
      variant: "outline",
      onClick: onMenu
    }, "See the menu"))));
  }
  Object.assign(window, {
    HeroMarquee
  });
})();

/* PizzaPage.jsx */
(() => {
  const {
    Headline,
    ScriptLabel,
    Button,
    StatPanel,
    VideoCard,
    SizeLineup,
    TextLink
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  const fmt = window.PZ_FMT;
  function PizzaPage({
    onOrder,
    onMenu,
    onPlay,
    onPick
  }) {
    const storyRef = React.useRef(null);
    const cutRef = React.useRef(null);
    const [size, setSize] = React.useState("14");
    const [vw, setVw] = React.useState(window.innerWidth);
    React.useEffect(() => {
      let raf = 0;
      const update = () => {
        raf = 0;
        const el = storyRef.current,
          cut = cutRef.current;
        if (!el || !cut) return;
        const r = el.getBoundingClientRect();
        const h = cut.offsetHeight;
        const y = Math.min(r.height - h, Math.max(0, -r.top + (window.innerHeight - h) / 2));
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
        cut.style.transform = "translate3d(0," + y.toFixed(1) + "px,0) rotate(" + (-18 + p * 200).toFixed(2) + "deg)";
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      const onResize = () => {
        setVw(window.innerWidth);
        onScroll();
      };
      update();
      window.addEventListener("scroll", onScroll, {
        passive: true
      });
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(raf);
      };
    }, []);
    const base = D.items[0];
    const k = Math.min(1, Math.max(0.5, (vw - 280) / 1160));
    const sel = D.lineup.find(s => s.id === size);
    const selPrice = sel.price != null ? sel.price : base.price + D.sizes.find(s => s.id === size).delta;
    return React.createElement("main", {
      className: "kit-main"
    }, React.createElement(HeroMarquee, {
      onPick: onPick,
      onMenu: onMenu
    }), React.createElement("div", {
      className: "story",
      ref: storyRef
    }, React.createElement("div", {
      className: "story__layer"
    }, React.createElement("div", {
      className: "story__cutout",
      ref: cutRef
    }, React.createElement("img", {
      src: base.img,
      alt: "Margherita"
    }))), React.createElement("section", {
      className: "intro"
    }, React.createElement("div", {
      className: "intro__copy"
    }, React.createElement(ScriptLabel, null, "House classic"), React.createElement(Headline, {
      level: "display",
      className: "kit-display-sm"
    }, "Classic", React.createElement("br", null), "Margherita"), React.createElement("p", {
      className: "pz-small"
    }, "Our first pie and still the one we judge ourselves by. Hand-crushed San Marzano tomatoes, torn fior di latte, a fistful of basil and a slick of good olive oil \u2014 then ninety seconds in a 900\xB0 dome until the edge blisters and the middle stays soft. Simple on paper, stubborn in practice. Fold it, don\u2019t fight it."), React.createElement(Button, {
      variant: "ink",
      onClick: () => onOrder("14")
    }, "Order now")), React.createElement("div", {
      "aria-hidden": "true"
    }), React.createElement(StatPanel, {
      stats: D.stats
    })), React.createElement("section", {
      className: "taste"
    }, React.createElement(Headline, {
      level: "mega",
      as: "h2",
      className: "taste__word"
    }, "Blistered"), React.createElement("div", {
      className: "taste__grid"
    }, React.createElement("div", {
      "aria-hidden": "true"
    }), React.createElement("div", {
      "aria-hidden": "true"
    }), React.createElement("div", {
      className: "taste__copy"
    }, React.createElement("p", {
      className: "pz-small"
    }, "A charred, chewy, gently tangy crust with bright tomato, milky mozzarella and a peppery hit of basil. It\u2019s the pie we eat on our day off, which tells you everything."), React.createElement(Headline, {
      level: "h4"
    }, "The bake"), React.createElement("p", {
      className: "pz-small"
    }, "Neapolitan at heart, but we don\u2019t sweat the rulebook. High-hydration dough, cold-fermented for three days, stretched by hand to order and baked right on the oven floor until it\u2019s spotted like a leopard. Eat it quick, while it\u2019s still talking back."))))), React.createElement("section", {
      className: "sizes"
    }, React.createElement(ScriptLabel, null, "Hungry level:"), React.createElement(Headline, {
      level: "display",
      align: "center"
    }, "Pick your size"), React.createElement(SizeLineup, {
      value: size,
      onChange: setSize,
      items: D.lineup.map((s, i) => ({
        ...s,
        labelSize: [17, 20, 25][i],
        width: Math.round(s.width * k),
        height: s.height ? Math.round(s.height * k) : undefined,
        media: s.shape === "rect" ? React.createElement("image-slot", {
          id: "size-" + s.id,
          shape: "rect",
          placeholder: s.label
        }) : i === 2 ? React.createElement("span", {
          style: {
            position: "relative",
            display: "block",
            width: "100%",
            height: "100%"
          }
        }, React.createElement("img", {
          src: base.img,
          alt: s.label + " Margherita",
          className: "pz-cutout",
          style: {
            objectFit: "contain"
          }
        }), React.createElement("svg", {
          viewBox: "0 0 100 100",
          "aria-hidden": "true",
          style: {
            position: "absolute",
            left: "-12%",
            top: "-12%",
            width: "124%",
            height: "124%",
            overflow: "visible",
            pointerEvents: "none"
          }
        }, React.createElement("defs", null, React.createElement("path", {
          id: "crust-arc",
          d: "M 8,50 A 42,42 0 0 1 92,50",
          fill: "none"
        })), React.createElement("text", {
          style: {
            fontFamily: "var(--font-display)",
            fontSize: 9,
            letterSpacing: 2.5,
            fill: "var(--text-brand)",
            textTransform: "uppercase"
          }
        }, React.createElement("textPath", {
          href: "#crust-arc",
          startOffset: "50%",
          textAnchor: "middle"
        }, "Margherita")))) : React.createElement("img", {
          src: base.img,
          alt: s.label + " Margherita",
          className: "pz-cutout",
          style: {
            objectFit: "contain"
          }
        })
      }))
    }), React.createElement("div", {
      className: "sizes__cta"
    }, React.createElement(TextLink, {
      size: "md",
      arrow: true,
      onClick: () => onOrder(size)
    }, "Order " + sel.cta + " — " + fmt(selPrice)))), React.createElement("section", {
      className: "pairings"
    }, React.createElement("div", {
      className: "pairings__photo pairings__duo"
    }, React.createElement("img", {
      src: "pairing-loaded-fries.webp",
      alt: "Loaded fries with cheese sauce and bacon"
    })), React.createElement("div", {
      className: "pairings__copy"
    }, React.createElement(ScriptLabel, null, "Pairings"), React.createElement(Headline, {
      level: "display",
      className: "kit-display-sm"
    }, "Don\u2019t forget", React.createElement("br", null), "the fries"), React.createElement("p", {
      className: "pz-small",
      style: {
        fontSize: 15
      }
    }, "Cheesy garlic bread for the table, a basket of fries (or the loaded ones), and an ice-cold Olipop to wash it down."), React.createElement(Button, {
      variant: "ink",
      iconRight: "arrow-right",
      onClick: onMenu
    }, "See the full menu"))), React.createElement("section", {
      className: "about",
      id: "about"
    }, React.createElement("div", {
      className: "about__panel"
    }, React.createElement(ScriptLabel, null, "About ", D.brand.name), React.createElement(Headline, {
      level: "display",
      className: "kit-display-sm"
    }, "Pull up", React.createElement("br", null), "a chair"), React.createElement("p", {
      className: "pz-body"
    }, D.brand.name, " is a neighborhood pizzeria with one big oven and a short list of rules: real fire, slow dough, good tomatoes, and nothing on the menu we wouldn\u2019t eat on our day off."), React.createElement("p", {
      className: "pz-body"
    }, "Grab a slice at the counter, stay for a whole pie by the window, or take one home still talking back. Either way, the oven\u2019s on and there\u2019s a seat with your name on it."), React.createElement(Button, {
      variant: "ink",
      iconRight: "arrow-right",
      onClick: onMenu
    }, "See the menu"))));
  }
  Object.assign(window, {
    PizzaPage
  });
})();

/* MenuPage.jsx */
(() => {
  const {
    ScriptLabel,
    Headline,
    Tabs,
    Tag,
    MenuCard,
    TextLink
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  function MenuPage({
    onPick
  }) {
    const [cat, setCat] = React.useState("pizza");
    const [f, setF] = React.useState({
      veg: false,
      spicy: false
    });
    const toggle = k => setF(s => ({
      ...s,
      [k]: !s[k]
    }));
    const shown = D.items.filter(i => i.cat === cat && (!f.veg || i.tags.includes("veg") || i.tags.includes("vegan")) && (!f.spicy || i.tags.includes("spicy")));
    const rows = cat !== "pizza";
    return React.createElement("main", {
      className: "kit-main"
    }, React.createElement("div", {
      className: "menu"
    }, React.createElement("div", {
      className: "menu__head"
    }, React.createElement("div", null, React.createElement(ScriptLabel, null, "Fresh out the oven"), React.createElement(Headline, {
      level: "display"
    }, "The menu")), React.createElement("p", {
      className: "pz-small menu__note"
    }, "Pizzas are 14in in diameter, unless you say otherwise!")), React.createElement("div", {
      className: "menu__bar"
    }, React.createElement(Tabs, {
      value: cat,
      onChange: setCat,
      items: D.categories.map(c => ({
        ...c,
        count: D.items.filter(i => i.cat === c.id).length
      }))
    }), React.createElement("div", {
      className: "menu__filters"
    }, React.createElement(Tag, {
      icon: "leaf",
      onClick: () => toggle("veg"),
      selected: f.veg
    }, "Veg"), React.createElement(Tag, {
      icon: "flame",
      onClick: () => toggle("spicy"),
      selected: f.spicy
    }, "Spicy"))), shown.length ? React.createElement("div", {
      className: "menu__grid" + (rows ? " menu__grid--rows" : "")
    }, shown.map(it => React.createElement(MenuCard, {
      key: it.id,
      layout: rows ? "row" : "stack",
      name: it.name,
      price: it.price,
      badge: it.badge,
      description: it.desc,
      tags: it.tags.map(t => D.tags[t]),
      image: rows ? undefined : it.img,
      alt: it.name,
      media: rows && it.img ? React.createElement("img", {
        src: it.img,
        alt: it.name,
        className: "kit-side-photo" + (it.cut ? " kit-side-cut" : "")
      }) : it.img ? undefined : React.createElement("image-slot", {
        id: "cut-" + it.id,
        shape: rows ? "rect" : "circle",
        placeholder: it.name
      }),
      onClick: () => onPick(it),
      onAdd: () => onPick(it)
    }))) : React.createElement("div", {
      className: "menu__empty"
    }, React.createElement(ScriptLabel, null, "Nothing matches that combo."), React.createElement(TextLink, {
      size: "md",
      onClick: () => setF({
        veg: false,
        spicy: false
      })
    }, "Clear filters"))));
  }
  Object.assign(window, {
    MenuPage
  });
})();

/* CustomizeDialog.jsx */
(() => {
  const {
    Dialog,
    Radio,
    Select,
    Checkbox,
    Switch,
    QuantityStepper,
    Button,
    Tag
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  const fmt = window.PZ_FMT;
  function CustomizeDialog({
    item,
    onClose,
    onAdd
  }) {
    const [size, setSize] = React.useState(D.sizes.some(s => s.id === item.presetSize) ? item.presetSize : "14");
    const [crust, setCrust] = React.useState("classic");
    const [tops, setTops] = React.useState({});
    const [well, setWell] = React.useState(false);
    const [qty, setQty] = React.useState(1);
    const sz = D.sizes.find(s => s.id === size);
    const cr = D.crusts.find(c => c.id === crust);
    const extras = D.toppings.filter(t => tops[t.id]);
    const unit = item.price + sz.delta + cr.price + extras.reduce((n, t) => n + t.price, 0);
    const summary = [sz.label, cr.label, ...extras.map(e => e.label), well && "Well done"].filter(Boolean).join(" · ");
    return React.createElement(Dialog, {
      size: "lg",
      eyebrow: "Make it yours",
      title: item.name,
      onClose: onClose,
      footer: React.createElement("div", {
        className: "cz__foot"
      }, React.createElement(QuantityStepper, {
        value: qty,
        onChange: setQty
      }), React.createElement(Button, {
        size: "lg",
        onClick: () => onAdd({
          id: item.id,
          name: item.name,
          unit,
          qty,
          summary
        })
      }, "Add to order — " + fmt(unit * qty)))
    }, React.createElement("div", {
      className: "cz"
    }, React.createElement("div", {
      className: "cz__media"
    }, React.createElement("div", {
      className: "cz__cut"
    }, item.img ? React.createElement("img", {
      src: item.img,
      alt: item.name
    }) : React.createElement("image-slot", {
      id: "dlg-" + item.id,
      shape: "circle",
      placeholder: item.name + " cutout"
    })), React.createElement("p", {
      className: "pz-small"
    }, item.desc), item.tags.length > 0 && React.createElement("div", {
      className: "cz__tags"
    }, item.tags.map(t => React.createElement(Tag, {
      key: t,
      size: "sm",
      tone: D.tags[t].tone,
      icon: D.tags[t].icon
    }, D.tags[t].label)))), React.createElement("div", {
      className: "cz__form"
    }, React.createElement("div", {
      className: "cz__group"
    }, React.createElement("span", {
      className: "pz-field__label"
    }, "Size"), React.createElement("div", {
      className: "cz__sizes"
    }, D.sizes.map(s => React.createElement(Radio, {
      key: s.id,
      variant: "tile",
      name: "cz-size",
      label: s.label,
      description: s.serves,
      meta: fmt(item.price + s.delta),
      checked: size === s.id,
      onChange: () => setSize(s.id)
    })))), React.createElement(Select, {
      label: "Crust",
      value: crust,
      onChange: e => setCrust(e.target.value),
      options: D.crusts.map(c => ({
        value: c.id,
        label: c.label + (c.price ? " (+$" + c.price + ")" : "")
      }))
    }), React.createElement("div", {
      className: "cz__group"
    }, React.createElement("span", {
      className: "pz-field__label"
    }, "Extras"), React.createElement("div", {
      className: "cz__extras"
    }, D.toppings.map(t => React.createElement(Checkbox, {
      key: t.id,
      label: t.label,
      meta: t.price ? "+$" + t.price : "Free",
      checked: !!tops[t.id],
      onChange: e => setTops({
        ...tops,
        [t.id]: e.target.checked
      })
    })))), React.createElement(Switch, {
      label: "Well done",
      description: "Extra char on the crust.",
      checked: well,
      onChange: e => setWell(e.target.checked)
    }))));
  }
  Object.assign(window, {
    CustomizeDialog
  });
})();

/* CartDrawer.jsx */
(() => {
  const {
    Dialog,
    Tabs,
    Input,
    Select,
    QuantityStepper,
    TextLink,
    Button,
    ScriptLabel
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  const fmt = window.PZ_FMT;
  function CartDrawer({
    lines,
    setLines,
    placed,
    onPlace,
    onClose,
    onBrowse
  }) {
    const [mode, setMode] = React.useState("delivery");
    const [addr, setAddr] = React.useState("");
    const [loc, setLoc] = React.useState(D.locations[0].value);
    const [err, setErr] = React.useState(null);
    const sub = lines.reduce((n, l) => n + l.unit * l.qty, 0);
    const fee = mode === "delivery" && lines.length ? 3.99 : 0;
    const total = sub + fee;
    const setQty = (key, q) => setLines(ls => q <= 0 ? ls.filter(l => l.key !== key) : ls.map(l => l.key === key ? {
      ...l,
      qty: q
    } : l));
    const place = () => {
      if (mode === "delivery" && !addr.trim()) {
        setErr("We need somewhere to bring it.");
        return;
      }
      onPlace();
    };
    if (placed) {
      const where = mode === "delivery" ? "Heading to " + addr + ". We’ll text when it’s out the door." : "Pick up at the " + D.locations.find(l => l.value === loc).label + ". Your name’s on the box.";
      return React.createElement(Dialog, {
        placement: "right",
        eyebrow: "Order\u2019s in!",
        title: mode === "delivery" ? "See you in 35" : "Ready in 20",
        onClose: onClose
      }, React.createElement("div", {
        className: "cart"
      }, React.createElement("p", {
        className: "pz-body"
      }, where), React.createElement("div", {
        className: "cart__lines"
      }, lines.map(l => React.createElement("div", {
        className: "cart__line",
        key: l.key
      }, React.createElement("div", null, React.createElement("div", {
        className: "cart__name"
      }, l.qty + " × " + l.name), React.createElement("div", {
        className: "cart__meta"
      }, l.summary)), React.createElement("div", {
        className: "cart__price"
      }, fmt(l.unit * l.qty))))), React.createElement("div", {
        className: "cart__total"
      }, React.createElement("span", null, "Paid"), React.createElement("span", null, fmt(total))), React.createElement("div", null, React.createElement(Button, {
        variant: "ink",
        iconRight: "arrow-right",
        onClick: onBrowse
      }, "Back to the menu"))));
    }
    const footer = lines.length ? React.createElement("div", {
      className: "cart__foot"
    }, React.createElement("div", {
      className: "cart__sum"
    }, React.createElement("span", null, "Subtotal"), React.createElement("span", null, fmt(sub))), mode === "delivery" && React.createElement("div", {
      className: "cart__sum"
    }, React.createElement("span", null, "Delivery"), React.createElement("span", null, fmt(fee))), React.createElement("div", {
      className: "cart__total"
    }, React.createElement("span", null, "Total"), React.createElement("span", null, fmt(total))), React.createElement(Button, {
      block: true,
      size: "lg",
      onClick: place
    }, "Place order — " + fmt(total))) : null;
    return React.createElement(Dialog, {
      placement: "right",
      eyebrow: "Almost there",
      title: "Your order",
      onClose: onClose,
      footer: footer
    }, lines.length === 0 ? React.createElement("div", {
      className: "cart__empty"
    }, React.createElement(ScriptLabel, null, "Nothing in here yet."), React.createElement("p", {
      className: "pz-small"
    }, "The oven\u2019s hot. Go pick something."), React.createElement(Button, {
      variant: "ink",
      iconRight: "arrow-right",
      onClick: onBrowse
    }, "See the menu")) : React.createElement("div", {
      className: "cart"
    }, React.createElement(Tabs, {
      variant: "segmented",
      value: mode,
      onChange: setMode,
      style: {
        width: "100%"
      },
      items: [{
        id: "delivery",
        label: "Delivery",
        icon: "truck"
      }, {
        id: "pickup",
        label: "Pickup",
        icon: "store"
      }]
    }), mode === "delivery" ? React.createElement(Input, {
      label: "Deliver to",
      icon: "map-pin",
      placeholder: "Street address",
      value: addr,
      onChange: e => {
        setAddr(e.target.value);
        setErr(null);
      },
      error: err,
      hint: "About 35 min"
    }) : React.createElement(Select, {
      label: "Pick up from",
      value: loc,
      onChange: e => setLoc(e.target.value),
      options: D.locations,
      hint: "Ready in about 20 min"
    }), React.createElement("div", {
      className: "cart__lines"
    }, lines.map(l => React.createElement("div", {
      className: "cart__line",
      key: l.key
    }, React.createElement("div", null, React.createElement("div", {
      className: "cart__name"
    }, l.name), React.createElement("div", {
      className: "cart__meta"
    }, l.summary)), React.createElement("div", {
      className: "cart__price"
    }, fmt(l.unit * l.qty)), React.createElement("div", {
      className: "cart__row"
    }, React.createElement(QuantityStepper, {
      size: "sm",
      value: l.qty,
      min: 0,
      onChange: q => setQty(l.key, q)
    }), React.createElement(TextLink, {
      onClick: () => setQty(l.key, 0)
    }, "Remove")))))));
  }
  Object.assign(window, {
    CartDrawer
  });
})();

/* App.jsx */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    Toast,
    Dialog,
    Placeholder
  } = window.PizzaWebsiteDesignSystem_ca709c;
  const D = window.PZ_DATA;
  const fmt = window.PZ_FMT;
  const ROUTE_KEY = "pz-kit-route";
  function App() {
    const [route, setRoute] = React.useState(() => window.PZ_START || localStorage.getItem(ROUTE_KEY) || "pizza");
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [searchOpen, setSearchOpen] = React.useState(false);
    const [customizing, setCustomizing] = React.useState(null);
    const [lines, setLines] = React.useState([]);
    const [cartOpen, setCartOpen] = React.useState(false);
    const [placed, setPlaced] = React.useState(false);
    const [video, setVideo] = React.useState(false);
    const [toasts, setToasts] = React.useState([]);
    const go = r => {
      setMenuOpen(false);
      if (r === "order") {
        setCartOpen(true);
        return;
      }
      const target = r === "about" ? "pizza" : r;
      setRoute(target);
      if (!window.PZ_START) localStorage.setItem(ROUTE_KEY, target);
      if (r === "about") {
        setTimeout(() => {
          const el = document.getElementById("about");
          if (el) window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY,
            behavior: "smooth"
          });
        }, 60);
      } else window.scrollTo(0, 0);
    };
    const dismiss = id => setToasts(ts => ts.filter(x => x.id !== id));
    const toast = t => {
      const id = Date.now() + Math.random();
      setToasts(ts => [...ts.slice(-2), {
        ...t,
        id
      }]);
      setTimeout(() => dismiss(id), 4200);
    };
    const addLine = line => {
      setPlaced(false);
      setLines(ls => [...ls, {
        ...line,
        key: Date.now() + Math.random()
      }]);
      toast({
        title: "Added to your order",
        message: (line.qty > 1 ? line.qty + " × " : "") + line.name + (line.summary ? " · " + line.summary : ""),
        actionLabel: "View order",
        onAction: () => setCartOpen(true)
      });
    };
    const pick = item => item.cat === "pizza" ? setCustomizing(item) : addLine({
      id: item.id,
      name: item.name,
      unit: item.price,
      qty: 1,
      summary: ""
    });
    const orderSize = sizeId => {
      const s = D.lineup.find(x => x.id === sizeId);
      if (s && s.price != null) addLine({
        id: "margherita-" + s.id,
        name: "Margherita",
        unit: s.price,
        qty: 1,
        summary: s.label
      });else setCustomizing({
        ...D.items[0],
        presetSize: sizeId
      });
    };
    const cartCount = lines.reduce((n, l) => n + l.qty, 0);
    return React.createElement(React.Fragment, null, React.createElement(SiteChrome, {
      route: route,
      menuOpen: menuOpen,
      setMenuOpen: setMenuOpen,
      onSearch: () => setSearchOpen(true),
      cartCount: cartCount,
      onCart: () => setCartOpen(true),
      onNav: go
    }), route === "menu" ? React.createElement(MenuPage, {
      onPick: pick
    }) : React.createElement(PizzaPage, {
      onPick: pick,
      onOrder: orderSize,
      onMenu: () => go("menu"),
      onPlay: () => setVideo(true)
    }), searchOpen && React.createElement(SearchDialog, {
      onClose: () => setSearchOpen(false),
      onPick: it => {
        setSearchOpen(false);
        pick(it);
      }
    }), customizing && React.createElement(CustomizeDialog, {
      item: customizing,
      onClose: () => setCustomizing(null),
      onAdd: line => {
        setCustomizing(null);
        addLine(line);
      }
    }), cartOpen && React.createElement(CartDrawer, {
      lines: lines,
      setLines: setLines,
      placed: placed,
      onPlace: () => {
        setPlaced(true);
        toast({
          tone: "brand",
          title: "Order’s in",
          message: "We’ll text you when it’s out the door."
        });
      },
      onClose: () => {
        setCartOpen(false);
        if (placed) {
          setLines([]);
          setPlaced(false);
        }
      },
      onBrowse: () => {
        setCartOpen(false);
        if (placed) {
          setLines([]);
          setPlaced(false);
        }
        go("menu");
      }
    }), video && React.createElement(Dialog, {
      size: "lg",
      eyebrow: "From the oven",
      title: "Meet the pizzaiolo",
      onClose: () => setVideo(false)
    }, React.createElement(Placeholder, {
      tone: "dark",
      ratio: "16 / 9",
      label: "Video player \u2014 supply the clip"
    })), React.createElement("div", {
      className: "kit-toasts"
    }, toasts.map(({
      id,
      ...t
    }) => React.createElement(Toast, _extends({
      key: id
    }, t, {
      onAction: t.onAction ? () => {
        dismiss(id);
        t.onAction();
      } : undefined,
      onClose: () => dismiss(id)
    })))));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));
})();
