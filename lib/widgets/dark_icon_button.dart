import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';

class DarkIconButton extends StatelessWidget {
  final Function()? onPressed;
  final Widget icon;

  const DarkIconButton({
    super.key,
    required this.onPressed,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Theme(
      data: Theme.of(context).copyWith(
        colorScheme: DarkTheme.of(context).colorScheme,
      ),
      child: IconButton(
        onPressed: onPressed,
        icon: icon,
      ),
    );
  }
}
