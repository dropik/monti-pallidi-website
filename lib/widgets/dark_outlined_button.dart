import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';

class DarkOutlinedButton extends StatelessWidget {
  const DarkOutlinedButton({
    super.key,
    required this.onPressed,
    required this.child,
  });

  final Function()? onPressed;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Theme(
      data: Theme.of(context).copyWith(
        colorScheme: DarkTheme.of(context).colorScheme,
      ),
      child: OutlinedButton(
        onPressed: onPressed,
        child: child,
      ),
    );
  }
}
