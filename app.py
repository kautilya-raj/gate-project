import gradio as gr

with open("index.html", "r", encoding="utf-8") as f:
    html_content = f.read()

demo = gr.HTML(html_content)

demo.launch()