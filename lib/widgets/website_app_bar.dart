import 'package:flutter/material.dart';

import 'package:monti_pallidi_website/widgets/dark_outlined_button.dart';
import 'package:monti_pallidi_website/widgets/dark_text_button.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';
import 'package:monti_pallidi_website/widgets/logo_group.dart';

class WebsiteAppBar extends StatelessWidget implements PreferredSizeWidget {
  const WebsiteAppBar({
    super.key,
  });

  @override
  Size get preferredSize => const Size.fromHeight(250);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: Colors.transparent,
      leading: const LogoGroup(),
      leadingWidth: 500,
      toolbarHeight: 250,
      actions: [
        DarkOutlinedButton(
          onPressed: () {},
          child: const Text("Home"),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: const Text("Rifugio"),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: const Text("Attività"),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: const Text("Contattaci"),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: Row(
            children: [
              Image.asset(
                "icons/flags/it.png",
                width: 24,
                height: 24,
              ),
              const SizedBox(width: 8),
              Icon(
                Icons.arrow_drop_down,
                color: DarkTheme.of(context).colorScheme.primary,
              ),
            ],
          ),
        ),
        const SizedBox(width: 64),
      ],
    );
  }
}
