# Exploration des LLM – Laboratoire IA

Application pédagogique statique en français, compatible GitHub Pages. Exécution locale des modèles ONNX par Transformers.js 3.8.1. Aucun compte Hugging Face, clé API, serveur Python ou service d'inférence nécessaire. Une connexion Internet est nécessaire au chargement du CDN et des poids publics. Les prompts ne sont pas transmis à un service d'inférence.

## Installation

1. Décompresser le ZIP ; déposer les fichiers à la racine d'un dépôt GitHub, par exemple `exploration-llm`.
2. Settings → Pages → Deploy from a branch → main → / (root) → Save.
3. Ouvrir la page GitHub Pages. Pour un test local : `python -m http.server 8000` et ouvrir `http://localhost:8000` (ne pas ouvrir en file://).

## Modèles et calculs

- Qwen2.5-0.5B Base : https://huggingface.co/onnx-community/Qwen2.5-0.5B
- Qwen2.5-0.5B Instruct : https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct
- MiniLM multilingue (encodeur distinct, représentation par token) : https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2
- Bibliothèque : https://huggingface.co/docs/transformers.js/v3.8.1/api/models

Les fichiers ONNX q8 des deux Qwen représentent environ 512 Mo chacun. Le modèle d'embeddings ajoute son propre téléchargement. Les modèles sont chargés à la demande, un seul modèle reste en mémoire ; un changement de modèle peut demander une réinitialisation de la session ONNX. Le cache navigateur peut éviter un nouveau téléchargement. Le moteur CPU WASM est sélectionné par défaut ; WebGPU est expérimental, dépend du navigateur et du matériel. La mémoire nécessaire dépasse la taille du fichier. En classe, tester d'abord avec un seul modèle et un court texte. Les navigateurs peuvent limiter le cache ou la mémoire.

Le calcul utilise les logits du dernier token, softmax stable sur tout le vocabulaire après division par T. Top-K puis Top-P filtrent les candidats, et les probabilités de tirage sont renormalisées. Ce protocole pédagogique est explicite et ne reproduit pas toutes les règles de génération d'un chatbot. Les réglages ne modifient pas les poids. Le clic sur un token ajoute son ID exact (pas de retokenisation du texte généré). Chaque modèle poursuit sa propre séquence. La comparaison initiale en texte brut contrôle le format d'entrée ; le mode conversationnel ajoute le gabarit officiel uniquement pour Instruct. Les fragments UTF-8 peuvent afficher un caractère de remplacement. Contexte limité à 256 tokens par modèle pour limiter la mémoire.

Le module MiniLM utilise la dernière couche cachée par token, sans pooling de phrase. Similarité cosinus et ACP commune aux deux contextes, calculées sur les vrais vecteurs. Il ne montre ni les vecteurs internes de Qwen ni les embeddings initiaux. Les mots peuvent être découpés en plusieurs tokens : choisir le même fragment ou le même ID pour une comparaison contrôlée. La projection ACP perd de l'information ; ne pas en déduire une mesure exacte du sens. Contextes limités à 64 tokens chacun. Les exemples multilingues sont intégrés ; il n'y a pas de traduction automatique.

## Vérification

Tests de syntaxe JavaScript et tests unitaires des calculs (softmax, filtres, cosinus, ACP). Aucun test de bout en bout avec téléchargement des centaines de Mo de poids et inférence dans un navigateur n'a été réalisé. Cette version est à tester sur GitHub Pages avant une séance.
