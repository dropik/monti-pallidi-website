import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/logo_group.dart';

class WebsiteAppBar extends StatelessWidget implements PreferredSizeWidget {
  const WebsiteAppBar({
    super.key,
  });

  @override
  Size get preferredSize => const Size.fromHeight(300);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: Colors.transparent,
      leading: const LogoGroup(),
      leadingWidth: 500,
      toolbarHeight: 300,
    );
  }
}
