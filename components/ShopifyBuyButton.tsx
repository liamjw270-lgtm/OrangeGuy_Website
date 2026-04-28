'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    ShopifyBuy: any
  }
}

interface Props {
  productId: string
  componentId: string
  buttonText?: string
  buttonDestination?: string
}

export default function ShopifyBuyButton({
  productId,
  componentId,
  buttonText = 'Add to cart',
  buttonDestination,
}: Props) {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const scriptURL = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js'

    function ShopifyBuyInit() {
      const client = window.ShopifyBuy.buildClient({
        domain: 'zcz4an-kd.myshopify.com',
        storefrontAccessToken: '717216c56c30145c9470eec48bed19f5',
      })

      window.ShopifyBuy.UI.onReady(client).then(function (ui: any) {
        const productConfig: any = {
          "product": {
            "styles": {
              "product": {
                "@media (min-width: 601px)": {
                  "max-width": "calc(25% - 20px)",
                  "margin-left": "20px",
                  "margin-bottom": "50px"
                }
              },
              "button": {
                "font-family": "Lato, sans-serif",
                "font-weight": "bold",
                ":hover": { "background-color": "#dc810a" },
                "background-color": "#f48f0b",
                ":focus": { "background-color": "#dc810a" },
                "border-radius": "28px",
                "padding-left": "55px",
                "padding-right": "55px"
              }
            },
            "contents": {
              "img": false,
              "title": false,
              "price": false
            },
            "text": { "button": buttonText },
            "googleFonts": ["Lato"]
          },
          "productSet": {
            "styles": {
              "products": {
                "@media (min-width: 601px)": { "margin-left": "-20px" }
              }
            }
          },
          "modalProduct": {
            "contents": {
              "img": false,
              "imgWithCarousel": true,
              "button": false,
              "buttonWithQuantity": true
            },
            "styles": {
              "product": {
                "@media (min-width: 601px)": {
                  "max-width": "100%",
                  "margin-left": "0px",
                  "margin-bottom": "0px"
                }
              },
              "button": {
                "font-family": "Lato, sans-serif",
                "font-weight": "bold",
                ":hover": { "background-color": "#dc810a" },
                "background-color": "#f48f0b",
                ":focus": { "background-color": "#dc810a" },
                "border-radius": "28px",
                "padding-left": "55px",
                "padding-right": "55px"
              }
            },
            "googleFonts": ["Lato"],
            "text": { "button": "Add to cart" }
          },
          "option": {},
          "cart": {
            "styles": {
              "button": {
                "font-family": "Lato, sans-serif",
                "font-weight": "bold",
                ":hover": { "background-color": "#dc810a" },
                "background-color": "#f48f0b",
                ":focus": { "background-color": "#dc810a" },
                "border-radius": "28px"
              }
            },
            "text": { "total": "Subtotal", "button": "Checkout" },
            "googleFonts": ["Lato"]
          },
          "toggle": {
            "styles": {
              "toggle": {
                "font-family": "Lato, sans-serif",
                "font-weight": "bold",
                "background-color": "#f48f0b",
                ":hover": { "background-color": "#dc810a" },
                ":focus": { "background-color": "#dc810a" }
              }
            },
            "googleFonts": ["Lato"]
          }
        }

        if (buttonDestination) {
          productConfig.product.buttonDestination = buttonDestination
        }

        ui.createComponent('product', {
          id: productId,
          node: document.getElementById(componentId),
          moneyFormat: '%24%7B%7Bamount%7D%7D',
          options: productConfig,
        })
      })
    }

    function loadScript() {
      const script = document.createElement('script')
      script.async = true
      script.src = scriptURL
      ;(document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(script)
      script.onload = ShopifyBuyInit
    }

    if (window.ShopifyBuy) {
      if (window.ShopifyBuy.UI) {
        ShopifyBuyInit()
      } else {
        loadScript()
      }
    } else {
      loadScript()
    }
  }, [])

  return <div id={componentId} />
}
