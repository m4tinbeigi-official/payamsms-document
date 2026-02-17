window.onload = function() {
  //<editor-fold desc="Changeable Configuration Block">
 const spec = {
  openapi: "3.0.1",
  info: { title: "راهنمای وب سرویس", version: "v0" },
  servers: [
    { url: "https://www.payamsms.com", description: "Main Environment" },
    { url: "http://10.0.100.41", description: "Main Environment" }
  ],
  security: [{ bearerAuth: [],basicAuth:[] }],
 
  paths: {
    "/auth/oauth/token": {
      post: {
        tags: ["لاگین"],
        summary: "ورود",
        description: "ورود به سیستم",
        operationId: "postAccessToken",
        "parameters": [
          {
            "name": "Authorization",
            "in": "header",
            "description": "برای دریافت کلاینت و سکرت خود با اطلاعات کاربری ادمین سازمان خود در پنل لاگین و از قسمت پروفایل من آن را ایجاد و دریافت کنید",
            "required": true,
            "example": "",
            "schema": { "type": "string" }

            
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "example": {
                "systemName": "SYSTEM",
                "username": "USERNAME",
                "password": "PASSWORD",
                "scope": "webservice",
                "grant_type": "password"
              },
              description:
              "نام سیستم و نام کاربری و رمز عبور و اسکوپ را به صورت زیر وارد کنید",
            required: true,
            schema: {
              type: "object",
              additionalProperties: { type: "string" },
            },
            example: {
              systemName: "SYSTEM",
              username: "USERNAME",
              password: "PASSWORD",
              scope: "webservice",
              grant_type:"password"
            },
            }
          }
        },
        "responses": {
          "200": {
            "description": "",
            "content": {
              "application/json": {
                "schema": { "$ref": "#/components/schemas/OAuth2AccessToken" }
              }
            },
            "headers": {}
          }
        },
        "security": [{ "bearer": [] }]
      },
    },
    
    "/report/webservice/status": {
      get: {
        tags: ["گزارش"],
        summary: " جزئیات ارسال ",
        description: "نمایش جزئیات ارسال وب سرویس",
        operationId: "getWebserviceDetail",
        parameters: [
          {
            name: "ids",
            in: "query",
            description: "شناسه پیام",
            required: true,
            schema: { type: "array", items: { type: "string" } },
          },
          {
            name: "byCustomer",
            in: "query",
            description:
              "اگراین فیلد مقدارش صحیح باشد به معنای شناسه مشتری و در غیر این صورت شناسه سرور می باشد",
            required: true,
            schema: { type: "boolean" },
          },
        ],
        responses: {
          "200": {
            description: "OK",
            content: {
              "*/*": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/NewWebserviceReportDetailResponse",
                  },
                },
              },
            },
          },
        },
      },
    },
    "/report/webservice/mo": {
      get: {
        tags: ["گزارش"],
        summary: "جزئیات پیام دریافتی",
        description: "نمایش جزئیات پیام دریافتی وب سرویس",
        operationId: "getUserMoMessages",
        parameters: [
          {
            name: "number",
            in: "query",
            description: "شماره ای که از آن پیام ارسال شده",
            required: true,
            schema: { type: "string" },
          },
          {
            name: "id",
            in: "query",
            description: "شناسه پیام",
            required: false,
            schema: { type: "integer", format: "int64" },
          },
        ],
        responses: {
          "200": {
            description: "OK",
            content: {
              "*/*": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/MoMessagesInBound" },
                },
              },
            },
          },
        },
      },
    },
    "/accounting/webservice/balance": {
      get: {
        tags: ["حساب"],
        summary: "نمایش موجودی",
        description: "نمایش کل موجودی کاربر برای ارسال",
        operationId: "userBalance",
        responses: {
          "200": {
            description: "OK",
            content: {
              "*/*": { schema: { type: "integer", format: "int64" } },
            },
          },
        },
      },
    },
    "/panel/webservice/send": {
      "post": {
        "tags": ["وب سرویس جدید"],
        "summary": "ارسال پیام",
        "description": "ارسال پیام به صورت گروهی",
        "operationId": "sendSMS",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": { "$ref": "#/components/schemas/SmsItem" }
              }
            }
          },
          "required": true
        },
        "responses": {
          "401": {
            "description": "توکن ارسالی معتبر نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "200": {
            "description": "ارسال با موفقیت انجام شد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "503": {
            "description": "لطفا دقایقی بعد تلاش بفرمایید",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "403": {
            "description": "شما دسترسی برای انجام این کار را ندارید",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "500": {
            "description": "سرویس مورد نظر در دسترس نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/panel/webservice/sendMultipleWithSrc": {
      "post": {
        "tags": ["وب سرویس جدید"],
        "summary": "ارسال پیام",
        "description": "ارسال پیام گروهی با سرشماره ثابت",
        "operationId": "sendSMSWithSrcNumberConstant",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SmsItemWithSrcNumberConstant"
              }
            }
          },
          "required": true
        },
        "responses": {
          "401": {
            "description": "توکن ارسالی معتبر نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "200": {
            "description": "ارسال با موفقیت انجام شد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "503": {
            "description": "لطفا دقایقی بعد تلاش بفرمایید",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "403": {
            "description": "شما دسترسی برای انجام این کار را ندارید",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "500": {
            "description": "سرویس مورد نظر در دسترس نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/panel/webservice/sendMultipleWithSrcBody": {
      "post": {
        "tags": ["وب سرویس جدید"],
        "summary": "ارسال پیام",
        "description": "ارسال پیام گروهی با سرشماره و متن ثابت",
        "operationId": "sendSMSWithSrcNumberAndBodyConstant",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SmsItemWithSrcNumberAndBodyConstant"
              }
            }
          },
          "required": true
        },
        "responses": {
          "401": {
            "description": "توکن ارسالی معتبر نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "200": {
            "description": "ارسال با موفقیت انجام شد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "503": {
            "description": "لطفا دقایقی بعد تلاش بفرمایید",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "403": {
            "description": "شما دسترسی برای انجام این کار را ندارید",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          },
          "500": {
            "description": "سرویس مورد نظر در دسترس نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/SmsWebserviceResponse"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/panel/webservice/cancelScheduled": {
      "post": {
        "tags": ["وب سرویس جدید"],
        "summary": "لغو پیام",
        "description": "لغو ارسال پیام زمانبندی شده",
        "operationId": "cancelScheduledByServerId",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CancelScheduledRequest"
              }
            }
          },
          "required": true
        },
        "responses": {
          "401": {
            "description": "توکن ارسالی معتبر نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "$ref": "#/components/schemas/CancelScheduledResponse"
                }
              }
            }
          },
          "200": {
            "description": "ارسال با موفقیت انجام شد",
            "content": {
              "*/*": {
                "schema": {
                  "$ref": "#/components/schemas/CancelScheduledResponse"
                }
              }
            }
          },
          "503": {
            "description": "لطفا دقایقی بعد تلاش بفرمایید",
            "content": {
              "*/*": {
                "schema": {
                  "$ref": "#/components/schemas/CancelScheduledResponse"
                }
              }
            }
          },
          "403": {
            "description": "شما دسترسی برای انجام این کار را ندارید",
            "content": {
              "*/*": {
                "schema": {
                  "$ref": "#/components/schemas/CancelScheduledResponse"
                }
              }
            }
          },
          "500": {
            "description": "سرویس مورد نظر در دسترس نمی‌باشد",
            "content": {
              "*/*": {
                "schema": {
                  "$ref": "#/components/schemas/CancelScheduledResponse"
                }
              }
            }
          }
        }
      }
    },
    "/panel/webservice/scheduledList": {
      "get": {
        "tags": ["وب سرویس جدید"],
        "summary": "لیست پیام ها",
        "description": "لیست  پیام های زمانبندی شده",
        "operationId": "getScheduledList",
        "parameters": [
          {
            "name": "serverId",
            "in": "query",
            "description": "شناسه ای که از سمت سرور به شما داده می شود",
            "required": false,
            "schema": { "type": "string" }
          },
          {
            "name": "customerId",
            "in": "query",
            "description": "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال میشود ",
            "required": false,
            "schema": { "type": "string" }
          },
          {
            "name": "from",
            "in": "query",
            "description": "زمانبدی از تاریخ مورد نظر",
            "required": false,
            "schema": { "type": "string", "format": "date-time" },
            "example": "yyyy-mm-dd HH:mm:ss"
          },
          {
            "name": "to",
            "in": "query",
            "description": "زمانبدی تا تاریخ مورد نظر",
            "required": false,
            "schema": { "type": "string", "format": "date-time" },
            "example": "yyyy-mm-dd HH:mm:ss"
          },
          {
            "name": "page",
            "in": "query",
            "required": false,
            "schema": { "type": "integer", "format": "int32", "default": 0 }
          },
          {
            "name": "size",
            "in": "query",
            "required": false,
            "schema": { "type": "integer", "format": "int32", "default": 10 }
          }
        ],
        "responses": {
          "401": {
            "description": "توکن ارسالی معتبر نمی‌باشد",
            "content": {
              "*/*": {
                "schema": { "$ref": "#/components/schemas/ScheduledMessages" }
              }
            }
          },
          "200": {
            "description": "ارسال با موفقیت انجام شد",
            "content": {
              "*/*": {
                "schema": { "$ref": "#/components/schemas/ScheduledMessages" }
              }
            }
          },
          "503": {
            "description": "لطفا دقایقی بعد تلاش بفرمایید",
            "content": {
              "*/*": {
                "schema": { "$ref": "#/components/schemas/ScheduledMessages" }
              }
            }
          },
          "403": {
            "description": "شما دسترسی برای انجام این کار را ندارید",
            "content": {
              "*/*": {
                "schema": { "$ref": "#/components/schemas/ScheduledMessages" }
              }
            }
          },
          "500": {
            "description": "سرویس مورد نظر در دسترس نمی‌باشد",
            "content": {
              "*/*": {
                "schema": { "$ref": "#/components/schemas/ScheduledMessages" }
              }
            }
          }
        }
      }
    }
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      "Bearer Authentication": {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
      basicAuth: { type: "http", scheme: "basic", bearerFormat: "JWT" },
    
    },
    schemas: {
      "SmsItem": {
        "required": ["body", "customerId", "recipient", "sendDate", "sender"],
        "type": "object",
        "properties": {
          "sender": {
            "pattern": "98+number",
            "type": "string",
            "description": "سرشماره ای که میخواهید از آن ارسال انجام شود"
          },
          "recipient": {
            "pattern": "98+number",
            "type": "string",
            "description": "شماره ای که میخواهید پیام شما را دریافت کند"
          },
          "body": {
            "type": "string",
            "description": "متنی که میخواهید برای کاربر نمایش داده شود"
          },
          "customerId": {
            "type": "string",
            "description": "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال میشود "
          },
          "sendDate": {
            "type": "string",
            "description": "زمان ارسال پیام که با فرمت نشان داده شده باید وارد شود",
            "example": "yyyy-mm-dd HH:mm:ss"
          }
        }
      },
      "SmsWebserviceResponse": {
        "type": "object",
        "properties": {
          "customerId": { "type": "string" },
          "mobile": { "type": "string" }
        }
      },
      "SmsItemWithOutSrcNumber": {
        "required": ["body", "customerId", "recipient", "sendDate"],
        "type": "object",
        "properties": {
          "recipient": {
            "pattern": "98+number",
            "type": "string",
            "description": "شماره ای که میخواهید پیام شما را دریافت کند"
          },
          "body": {
            "type": "string",
            "description": "متنی که میخواهید برای کاربر نمایش داده شود"
          },
          "customerId": {
            "type": "string",
            "description": "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال میشود "
          },
          "sendDate": {
            "type": "string",
            "description": "زمان ارسال پیام که با فرمت نشان داده شده باید وارد شود",
            "example": "yyyy-mm-dd HH:mm:ss"
          }
        }
      },
      "SmsItemWithSrcNumberConstant": {
        "required": ["sender"],
        "type": "object",
        "properties": {
          "sender": {
            "pattern": "98+number",
            "type": "string",
            "description": "سرشماره ای که میخواهید از آن ارسال انجام شود"
          },
          "smsItems": {
            "type": "array",
            "items": { "$ref": "#/components/schemas/SmsItemWithOutSrcNumber" }
          }
        }
      },
      "SmsItemWithOutSrcNumberAndBody": {
        "required": ["customerId", "recipient"],
        "type": "object",
        "properties": {
          "recipient": {
            "pattern": "98+number",
            "type": "string",
            "description": "شماره ای که میخواهید پیام شما را دریافت کند"
          },
          "customerId": {
            "type": "string",
            "description": "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال میشود "
          }
        }
      },
      "SmsItemWithSrcNumberAndBodyConstant": {
        "required": ["body", "sendDate", "sender"],
        "type": "object",
        "properties": {
          "sender": {
            "pattern": "98+number",
            "type": "string",
            "description": "سرشماره ای که میخواهید از آن ارسال انجام شود"
          },
          "body": {
            "type": "string",
            "description": "متنی که میخواهید برای کاربر نمایش داده شود"
          },
          "sendDate": {
            "type": "string",
            "description": "زمان ارسال پیام که با فرمت نشان داده شده باید وارد شود",
            "example": "yyyy-mm-dd HH:mm:ss"
          },
          "smsItems": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/SmsItemWithOutSrcNumberAndBody"
            }
          }
        }
      },
      "CancelScheduledRequest": {
        "required": ["cancelMessage", "serverId"],
        "type": "object",
        "properties": {
          "serverId": {
            "type": "string",
            "description": "شناسه ای که از سمت سرور برای پیگیری پیام به شما داده می شود"
          },
          "cancelMessage": { "type": "string", "description": "پیام لغو ارسال" }
        }
      },
      "CancelScheduledResponse": {
        "type": "object",
        "properties": {
          "serverId": { "type": "string" },
          "recipient": { "type": "string" },
          "status": { "type": "boolean" }
        }
      },
      "ScheduledMessage": {
        "type": "object",
        "properties": {
          "serverId": { "type": "string" },
          "customerId": { "type": "string" },
          "sendDate": { "type": "string" },
          "recipient": { "type": "string" },
          "message": { "type": "string" },
          "totalPrice": { "type": "integer", "format": "int64" },
          "parts": { "type": "integer", "format": "int32" }
        }
      },
      "ScheduledMessages": {
        "type": "object",
        "properties": {
          "totalItem": { "type": "integer", "format": "int64" },
          "totalPages": { "type": "integer", "format": "int32" },
          "currentPage": { "type": "integer", "format": "int32" },
          "scheduledMessages": {
            "type": "array",
            "items": { "$ref": "#/components/schemas/ScheduledMessage" }
          }
        }
      },



      NewWebserviceReportDetailResponse: {
        required: ["customerId"],
        type: "object",
        properties: {
          customerId: {
            type: "string",
            description:
              "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال شده است",
          },
          serverId: { type: "string", description: "شناسه سرور" },
          totalParts: {
            type: "integer",
            description: "تعداد کل پارت های پیام",
            format: "int64",
          },
          totalDeliveredParts: {
            type: "integer",
            description: "تعداد پارت های ارسال شده",
            format: "int64",
          },
          totalUnDeliveredParts: {
            type: "integer",
            description: "تعداد پارت های ارسال نشده",
            format: "int64",
          },
          totalUnKnownParts: {
            type: "integer",
            description: "تعداد پارت های غیرمشخص",
            format: "int64",
          },
          status: { type: "string", description: "وضعیت" },
        },
      },
      MoMessagesInBound: {
        type: "object",
        properties: {
          id: {
            type: "integer",
            description:
              "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال شده است",
            format: "int64",
          },
          from: {
            pattern: "982000xxx",
            type: "string",
            description: "شماره ای که مشتری از آن پیام ارسال کرده است",
          },
          to: {
            pattern: "98xxxxx",
            type: "string",
            description: "سرشماره ای که پیام دریافت کرده است",
          },
          date: {
            type: "string",
            description:
              "شناسه ای که از سمت کاربر برای پیگیری وضعیت پیام ارسال شده است",
          },
          body: { type: "string", description: "متن پیام" },
        },
      },
     
      "OAuth2AccessToken": {
        "type": "object",
        "properties": {
          "scope": {
            "type": "string",
          },
          "token_type": { "type": "string" },
          "expires_in": { "type": "integer", "format": "int32" },
          "refresh_token": { "type": "string" },
          "access_token": { "type": "string" },
         "userDetails": {
            "type": "object",
            "properties": {}
          },
        }
      }
    },
  },
};
  // the following lines will be replaced by docker/configurator, when it runs in a docker-container
  window.ui = SwaggerUIBundle({
    url: "./swagger.json",
    dom_id: '#swagger-ui',
    spec,
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  });

  //</editor-fold>
};
