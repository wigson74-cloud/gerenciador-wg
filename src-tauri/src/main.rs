#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use tauri::{WebviewUrl, WebviewWindowBuilder};

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let url = "https://gerenciador-wg.web.app/".parse().unwrap();
            WebviewWindowBuilder::new(app, "main", WebviewUrl::External(url))
                .title("Gerenciador Wigson Designer")
                .inner_size(1280.0, 800.0)
                .decorations(false)
                .disable_drag_drop_handler()
                .initialization_script(include_str!("barra.js"))
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("erro ao abrir o app");
}
