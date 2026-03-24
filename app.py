import gradio as gr

def load_html():
    with open("index.html", "r", encoding="utf-8") as f:
        return f.read()

with gr.Blocks() as demo:
    gr.HTML(load_html())

if __name__ == "__main__":
    demo.launch(server_name="0.0.0.0", server_port=7860)